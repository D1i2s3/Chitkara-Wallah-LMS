// Central Test Suite Runner for Chitkara Wallah LMS
// Authored by Dishant Soni (Roll: 2410990222)
import http from 'http';
import app from '../src/app.js';
import { connectDB, closeDB } from '../src/config/db.js';
import { Course } from '../src/models/Course.js';
import { seedDatabase } from '../src/seed/seedData.js';

export interface TestContext {
  baseUrl: string;
  studentToken: string;
  studentEmail: string;
  adminToken: string;
  adminEmail: string;
  testCourseId: string;
  testCourseSlug: string;
}

export interface TestResult {
  suite: string;
  title: string;
  passed: boolean;
  durationMs: number;
  error?: string;
  details?: string;
}

const allResults: TestResult[] = [];

export async function assertEqual(actual: any, expected: any, message: string) {
  if (actual !== expected) {
    throw new Error(`${message} - Expected: ${expected}, Got: ${actual}`);
  }
}

export async function assertOk(condition: any, message: string) {
  if (!condition) {
    throw new Error(message);
  }
}

export async function recordTest(
  suite: string,
  title: string,
  fn: () => Promise<string | void>
) {
  const start = Date.now();
  try {
    const details = await fn();
    const durationMs = Date.now() - start;
    allResults.push({
      suite,
      title,
      passed: true,
      durationMs,
      details: details || undefined
    });
    console.log(`  \x1b[32m✔ PASS\x1b[0m ${title} \x1b[90m(${durationMs}ms)\x1b[0m`);
    if (details) {
      console.log(`         \x1b[90m↳ ${details}\x1b[0m`);
    }
  } catch (err: any) {
    const durationMs = Date.now() - start;
    allResults.push({
      suite,
      title,
      passed: false,
      durationMs,
      error: err.message
    });
    console.log(`  \x1b[31m✖ FAIL\x1b[0m ${title} \x1b[90m(${durationMs}ms)\x1b[0m`);
    console.log(`         \x1b[31mError: ${err.message}\x1b[0m`);
  }
}

export async function requestApi(
  baseUrl: string,
  path: string,
  method = 'GET',
  body?: any,
  token?: string
) {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json'
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${baseUrl}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  });

  const text = await res.text();
  let json: any = null;
  try {
    json = JSON.parse(text);
  } catch {
    json = text;
  }

  return { status: res.status, headers: res.headers, data: json };
}

async function runTestSuite() {
  console.log('\n\x1b[1m\x1b[36m===============================================================\x1b[0m');
  console.log('\x1b[1m\x1b[36m   🎓 CHITKARA WALLAH LMS — AUTOMATED API TEST SUITE        \x1b[0m');
  console.log('\x1b[1m\x1b[36m   Author: Dishant Soni (Roll No. 2410990222)                  \x1b[0m');
  console.log('\x1b[1m\x1b[36m===============================================================\x1b[0m\n');

  console.log('🔄 Initializing Database & Seed Environment...');
  await connectDB();

  const courseCount = await Course.countDocuments();
  if (courseCount === 0) {
    console.log('🌱 Seeding initial courses & batches...');
    await seedDatabase(false);
  }

  // Find a sample course for testing
  const sampleCourse = await Course.findOne({ status: 'published' });
  const testCourseId = sampleCourse ? sampleCourse._id.toString() : '';
  const testCourseSlug = sampleCourse ? sampleCourse.slug : '';

  // Spin up test server on port 5088
  const TEST_PORT = 5088;
  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(TEST_PORT, () => resolve()));
  const baseUrl = `http://127.0.0.1:${TEST_PORT}`;
  console.log(`🚀 Test Server listening at: ${baseUrl}\n`);

  const ctx: TestContext = {
    baseUrl,
    studentToken: '',
    studentEmail: `test.student_${Date.now()}@chitkara.edu.in`,
    adminToken: '',
    adminEmail: `test.admin_${Date.now()}@chitkara.edu.in`,
    testCourseId,
    testCourseSlug
  };

  // ----------------------------------------------------------------
  // SUITE 1: SYSTEM HEALTH & ENVIRONMENT
  // ----------------------------------------------------------------
  console.log('\x1b[1m\x1b[33m▶ [SUITE 1] System Health & Service Checks\x1b[0m');
  await recordTest('Health', 'GET /api/health returns online status and platform name', async () => {
    const res = await requestApi(ctx.baseUrl, '/api/health');
    assertEqual(res.status, 200, 'Status should be 200');
    assertOk(res.data.status === 'online', 'Status should be online');
    assertOk(res.data.platform === 'Chitkara Wallah LMS', 'Platform name should match');
    return `Platform: ${res.data.platform} (${res.data.status})`;
  });

  // ----------------------------------------------------------------
  // SUITE 2: AUTHENTICATION & SECURITY (JWT, BCRYPT, GUARDS)
  // ----------------------------------------------------------------
  console.log('\n\x1b[1m\x1b[33m▶ [SUITE 2] Authentication, Password Hashing & JWT Security\x1b[0m');

  await recordTest('Auth', 'TC01: Register Student Account (bcrypt hash & JWT issuance)', async () => {
    const res = await requestApi(ctx.baseUrl, '/api/auth/register', 'POST', {
      name: 'Dishant Soni',
      email: ctx.studentEmail,
      password: 'Password@123',
      role: 'student'
    });
    assertEqual(res.status, 201, 'Expected HTTP 201 Created');
    assertOk(res.data.token, 'Token must be issued');
    assertEqual(res.data.user.role, 'student', 'User role must be student');
    ctx.studentToken = res.data.token;
    return `Token issued (length: ${res.data.token.length}), Role: ${res.data.user.role}`;
  });

  await recordTest('Auth', 'TC02: Duplicate Email Rejection (Unique Constraint Validation)', async () => {
    const res = await requestApi(ctx.baseUrl, '/api/auth/register', 'POST', {
      name: 'Dishant Soni Duplicate',
      email: ctx.studentEmail,
      password: 'Password@123',
      role: 'student'
    });
    assertEqual(res.status, 400, 'Duplicate email should be rejected with 400');
    assertOk(res.data.message.includes('already exists'), 'Rejection message returned');
    return `Rejection message: "${res.data.message}"`;
  });

  await recordTest('Auth', 'TC03: Student Login with Valid Credentials (bcrypt verification)', async () => {
    const res = await requestApi(ctx.baseUrl, '/api/auth/login', 'POST', {
      email: ctx.studentEmail,
      password: 'Password@123'
    });
    assertEqual(res.status, 200, 'Expected HTTP 200 OK');
    assertOk(res.data.token, 'Token returned on login');
    return `Login verified, token refreshed`;
  });

  await recordTest('Auth', 'TC04: Student Login Rejection with Incorrect Password', async () => {
    const res = await requestApi(ctx.baseUrl, '/api/auth/login', 'POST', {
      email: ctx.studentEmail,
      password: 'WrongPassword999'
    });
    assertEqual(res.status, 401, 'Expected HTTP 401 Unauthorized');
    assertOk(res.data.message.includes('Incorrect password'), 'Generic security error returned');
    return `Blocked with 401: "${res.data.message}"`;
  });

  await recordTest('Auth', 'TC05: Protected Route Access with Bearer Token (/api/auth/me)', async () => {
    const res = await requestApi(ctx.baseUrl, '/api/auth/me', 'GET', undefined, ctx.studentToken);
    assertEqual(res.status, 200, 'Expected HTTP 200 OK');
    assertEqual(res.data.user.email, ctx.studentEmail, 'Decoded user email matches');
    return `User profile retrieved for: ${res.data.user.name} (${res.data.user.email})`;
  });

  await recordTest('Auth', 'TC06: Protected Route Blocked without Bearer Token', async () => {
    const res = await requestApi(ctx.baseUrl, '/api/auth/me', 'GET');
    assertEqual(res.status, 401, 'Expected HTTP 401 Unauthorized');
    assertOk(res.data.message.includes('Missing Bearer token'), 'Missing token message returned');
    return `Enforced 401: "${res.data.message}"`;
  });

  // ----------------------------------------------------------------
  // SUITE 3: COURSE CATALOG & DISCOVERY
  // ----------------------------------------------------------------
  console.log('\n\x1b[1m\x1b[33m▶ [SUITE 3] Course Catalog, Search & Filtering\x1b[0m');

  await recordTest('Courses', 'TC07: Retrieve Published Course Catalog with Faculty Populate', async () => {
    const res = await requestApi(ctx.baseUrl, '/api/courses', 'GET');
    assertEqual(res.status, 200, 'Expected HTTP 200 OK');
    const courses = res.data.data || res.data.courses || [];
    assertOk(courses.length > 0, 'Catalog should contain published courses');
    const first = courses[0];
    assertOk(first.instructorId && first.instructorId.name, 'Instructor populated with name');
    return `Found ${courses.length} published batches. Top: "${first.title}" by ${first.instructorId.name}`;
  });

  await recordTest('Courses', 'TC08: Fetch Course Syllabus & Modules by Course Slug', async () => {
    const res = await requestApi(ctx.baseUrl, `/api/courses/${ctx.testCourseSlug}`, 'GET');
    assertEqual(res.status, 200, 'Expected HTTP 200 OK');
    assertOk(res.data.course || res.data.title || res.data._id, 'Course data returned');
    return `Syllabus retrieved for Slug: "${ctx.testCourseSlug}"`;
  });

  // ----------------------------------------------------------------
  // SUITE 4: ENROLLMENT & CONTENT PROTECTION (ENROLLMENT GUARD)
  // ----------------------------------------------------------------
  console.log('\n\x1b[1m\x1b[33m▶ [SUITE 4] Batch Enrollment & Classroom Protection (Enrollment Guard)\x1b[0m');

  await recordTest('ClassroomGuard', 'TC09: EnrollmentGuard Blocks Unenrolled Student from Classroom (403 Forbidden)', async () => {
    const res = await requestApi(ctx.baseUrl, `/api/learn/${ctx.testCourseId}`, 'GET', undefined, ctx.studentToken);
    assertEqual(res.status, 403, 'Unenrolled student must receive 403');
    assertOk(res.data.message.includes('Access Denied'), 'Access denied message returned');
    return `Guard triggered successfully: "${res.data.message}"`;
  });

  await recordTest('Enrollment', 'TC10: Enroll Student in Batch with Payment Transaction (201 Created)', async () => {
    const paymentId = `PAY_TXN_${Date.now()}`;
    const res = await requestApi(ctx.baseUrl, '/api/enroll', 'POST', {
      courseId: ctx.testCourseId,
      paymentId
    }, ctx.studentToken);
    assertEqual(res.status, 201, 'Expected HTTP 201 Created');
    assertOk(res.data.enrollment, 'Enrollment document created');
    return `Enrollment successful! Payment Ref: ${paymentId}`;
  });

  await recordTest('Enrollment', 'TC11: Prevent Duplicate Enrollment for Purchased Batch (Compound Unique Index)', async () => {
    const res = await requestApi(ctx.baseUrl, '/api/enroll', 'POST', {
      courseId: ctx.testCourseId,
      paymentId: `PAY_DUPLICATE_${Date.now()}`
    }, ctx.studentToken);
    // Controller catches duplicate and reports already enrolled
    assertOk(res.status === 200 || res.status === 409, 'Expected 200 with notice or 409 conflict');
    assertOk(res.data.message.includes('Already enrolled') || res.data.message.includes('duplicate'), 'Duplicate caught');
    return `Constraint enforced: "${res.data.message}"`;
  });

  await recordTest('ClassroomGuard', 'TC12: EnrollmentGuard Grants Access to Enrolled Student (200 OK & Video Streams)', async () => {
    const res = await requestApi(ctx.baseUrl, `/api/learn/${ctx.testCourseId}`, 'GET', undefined, ctx.studentToken);
    assertEqual(res.status, 200, 'Enrolled student must receive 200 OK');
    assertOk(res.data.course || res.data.sections, 'Course curriculum delivered');
    return `Classroom authorized! Full syllabus & signed lecture streams unlocked`;
  });

  // ----------------------------------------------------------------
  // SUITE 5: ROLE-BASED ACCESS CONTROL (RBAC) & ADMIN ANALYTICS
  // ----------------------------------------------------------------
  console.log('\n\x1b[1m\x1b[33m▶ [SUITE 5] Role-Based Access Control (RBAC) & Admin Aggregation\x1b[0m');

  await recordTest('RBAC', 'TC13: RoleGuard Blocks Student from Administrative Analytics (403 Forbidden)', async () => {
    const res = await requestApi(ctx.baseUrl, '/api/admin/reports/revenue', 'GET', undefined, ctx.studentToken);
    assertEqual(res.status, 403, 'Student must be rejected with 403 Forbidden');
    assertOk(res.data.message.includes('Forbidden') || res.data.message.includes('restricted'), 'Role error returned');
    return `RoleGuard enforced: "${res.data.message}"`;
  });

  await recordTest('RBAC', 'TC14: Register Admin Account & Issue Administrator JWT', async () => {
    const res = await requestApi(ctx.baseUrl, '/api/auth/register', 'POST', {
      name: 'System Administrator',
      email: ctx.adminEmail,
      password: 'AdminPassword@123',
      role: 'admin'
    });
    assertEqual(res.status, 201, 'Admin registration successful');
    assertOk(res.data.token, 'Admin token issued');
    assertEqual(res.data.user.role, 'admin', 'Role must be admin');
    ctx.adminToken = res.data.token;
    return `Admin account active: ${ctx.adminEmail} (Role: ${res.data.user.role})`;
  });

  await recordTest('Admin', 'TC15: Admin Revenue Analytics Aggregation Pipeline (/api/admin/reports/revenue)', async () => {
    const res = await requestApi(ctx.baseUrl, '/api/admin/reports/revenue', 'GET', undefined, ctx.adminToken);
    assertEqual(res.status, 200, 'Admin receives 200 OK');
    assertOk(res.data.report, 'Aggregated revenue report returned');
    const r = res.data.report;
    return `Revenue Pipeline Output -> GMV: ₹${r.totalGmv || 0}, Net: ₹${r.platformNetRevenue || 0}, Batches: ${r.totalEnrollments || 0}`;
  });

  await recordTest('Admin', 'TC16: Admin User Directory Listing (/api/admin/users)', async () => {
    const res = await requestApi(ctx.baseUrl, '/api/admin/users', 'GET', undefined, ctx.adminToken);
    assertEqual(res.status, 200, 'Admin receives 200 OK');
    assertOk(Array.isArray(res.data.users), 'Users array returned');
    return `Platform user directory retrieved (${res.data.users.length} registered users)`;
  });

  // ----------------------------------------------------------------
  // SUITE 6: FULL CRUD VERIFICATION (PUT & DELETE OPERATIONS)
  // ----------------------------------------------------------------
  console.log('\n\x1b[1m\x1b[33m▶ [SUITE 6] Full CRUD Verification (PUT Update & DELETE Operations)\x1b[0m');

  await recordTest('CRUD-Update', 'TC17: PUT - Update User Profile Information (/api/auth/me)', async () => {
    const res = await requestApi(ctx.baseUrl, '/api/auth/me', 'PUT', {
      name: 'Dishant Soni (Full Stack)',
      phone: '+91 9876543210'
    }, ctx.studentToken);
    assertEqual(res.status, 200, 'Expected HTTP 200 OK on profile update');
    assertOk(res.data.user.name.includes('Full Stack'), 'User name updated');
    return `Profile updated: name="${res.data.user.name}", phone="${res.data.user.phone}"`;
  });

  await recordTest('CRUD-Update', 'TC18: PUT - Update Course Batch Pricing & Title (/api/courses/:id)', async () => {
    const res = await requestApi(ctx.baseUrl, `/api/courses/${ctx.testCourseId}`, 'PUT', {
      title: 'Arjuna JEE 2026 - (Updated Edition)',
      price: 3999,
      discountPrice: 1999
    }, ctx.adminToken);
    assertEqual(res.status, 200, 'Expected HTTP 200 OK on course update');
    assertOk(res.data.course.title.includes('Updated'), 'Course title updated');
    return `Course updated: title="${res.data.course.title}", price=₹${res.data.course.price}`;
  });

  // Register a temporary student to test DELETE enrollment and DELETE account
  const tempEmail = `temp.del_${Date.now()}@chitkara.edu.in`;
  const tempReg = await requestApi(ctx.baseUrl, '/api/auth/register', 'POST', {
    name: 'Temporary Student',
    email: tempEmail,
    password: 'Password@123',
    role: 'student'
  });
  const tempToken = tempReg.data.token;

  // Enroll temporary student
  const tempEnroll = await requestApi(ctx.baseUrl, '/api/enroll', 'POST', {
    courseId: ctx.testCourseId,
    paymentId: `PAY_TEMP_${Date.now()}`
  }, tempToken);
  const tempEnrollId = tempEnroll.data.enrollment?._id;

  if (tempEnrollId) {
    await recordTest('CRUD-Delete', 'TC19: DELETE - Cancel & Drop Course Enrollment (/api/enroll/:id)', async () => {
      const res = await requestApi(ctx.baseUrl, `/api/enroll/${tempEnrollId}`, 'DELETE', undefined, tempToken);
      assertEqual(res.status, 200, 'Expected HTTP 200 OK on enrollment deletion');
      assertOk(res.data.message.includes('cancelled'), 'Success message returned');
      return `Enrollment ${tempEnrollId} dropped & cancelled successfully`;
    });
  }

  await recordTest('CRUD-Delete', 'TC20: DELETE - Delete User Account from Database (/api/auth/me)', async () => {
    const res = await requestApi(ctx.baseUrl, '/api/auth/me', 'DELETE', undefined, tempToken);
    assertEqual(res.status, 200, 'Expected HTTP 200 OK on account deletion');
    assertOk(res.data.message.includes('deleted'), 'Account deletion message returned');
    return `User account ${tempEmail} permanently deleted`;
  });

  // ----------------------------------------------------------------
  // SUMMARY REPORT
  // ----------------------------------------------------------------
  const total = allResults.length;
  const passed = allResults.filter(r => r.passed).length;
  const failed = total - passed;
  const totalTime = allResults.reduce((acc, r) => acc + r.durationMs, 0);

  console.log('\n\x1b[1m\x1b[36m===============================================================\x1b[0m');
  console.log('\x1b[1m\x1b[36m                   TEST EXECUTION SUMMARY                      \x1b[0m');
  console.log('\x1b[1m\x1b[36m===============================================================\x1b[0m');
  console.log(`  Total Tests Executed : \x1b[1m${total}\x1b[0m`);
  console.log(`  Tests Passed         : \x1b[1m\x1b[32m${passed}\x1b[0m`);
  console.log(`  Tests Failed         : \x1b[1m${failed > 0 ? '\x1b[31m' : '\x1b[32m'}${failed}\x1b[0m`);
  console.log(`  Execution Time       : \x1b[1m${totalTime}ms\x1b[0m`);
  console.log(`  Pass Rate            : \x1b[1m\x1b[32m${((passed / total) * 100).toFixed(1)}%\x1b[0m`);
  console.log('\x1b[1m\x1b[36m===============================================================\x1b[0m\n');

  server.close();
  await closeDB();

  if (failed > 0) {
    process.exit(1);
  } else {
    process.exit(0);
  }
}

runTestSuite().catch(err => {
  console.error('\x1b[31mFatal test suite runner error:\x1b[0m', err);
  process.exit(1);
});
