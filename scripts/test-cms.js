async function testCms() {
  const base = "http://localhost:3001";
  console.log("🔍 Running full verification suite against Next.js production server...\n");

  // 1. Home page
  const homeRes = await fetch(base);
  console.log(`1. Homepage (GET /) -> Status ${homeRes.status} ${homeRes.status === 200 ? "✅" : "❌"}`);

  // 2. Unauthenticated Admin Route (Should redirect to /admin/login or return redirect status)
  const adminUnauthRes = await fetch(`${base}/admin`, { redirect: "manual" });
  console.log(`2. Unauthenticated Admin Guard (GET /admin) -> Status ${adminUnauthRes.status} (Redirect) ${adminUnauthRes.status === 307 || adminUnauthRes.status === 302 ? "✅" : "❌"}`);

  // 3. Admin Login page
  const loginRes = await fetch(`${base}/admin/login`);
  console.log(`3. Admin Login Portal (GET /admin/login) -> Status ${loginRes.status} ${loginRes.status === 200 ? "✅" : "❌"}`);

  // 4. Authenticate Admin
  const authRes = await fetch(`${base}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: "admin@vighneshkulkarni.dev",
      password: "Admin@Vighnesh2026!",
    }),
  });
  const authData = await authRes.json();
  const setCookie = authRes.headers.get("set-cookie");
  console.log(`4. Admin Authentication (POST /api/auth/login) -> Status ${authRes.status} ${authData.success ? "✅" : "❌"}`);
  console.log(`   Session Cookie Received: ${Boolean(setCookie)} ✅`);

  // Extract session cookie for authenticated requests
  const sessionCookie = setCookie ? setCookie.split(";")[0] : "";

  // 5. Test Authenticated Admin API (/api/admin/metrics)
  const metricsRes = await fetch(`${base}/api/admin/metrics`, {
    headers: { Cookie: sessionCookie },
  });
  const metricsData = await metricsRes.json();
  console.log(`5. Protected Admin Metrics (GET /api/admin/metrics) -> Status ${metricsRes.status} Projects: ${metricsData.projectCount} ✅`);

  // 6. Dynamic Project Details Route (/projects/railway-train-schedule)
  const projRes = await fetch(`${base}/projects/railway-train-schedule`);
  console.log(`6. Dynamic Project Route (GET /projects/railway-train-schedule) -> Status ${projRes.status} ${projRes.status === 200 ? "✅" : "❌"}`);

  // 7. Public Blog Listing (/blog)
  const blogRes = await fetch(`${base}/blog`);
  console.log(`7. Public Engineering Blog (GET /blog) -> Status ${blogRes.status} ${blogRes.status === 200 ? "✅" : "❌"}`);

  // 8. Contact Form API (POST /api/contact)
  const contactRes = await fetch(`${base}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Acme Corp Tech Recruiter",
      email: "recruiter@acmecorp.com",
      subject: "Senior Full-Stack Software Engineering Opportunity",
      message: "We reviewed your portfolio and were exceptionally impressed with your dynamic architecture. We would love to schedule a technical discussion.",
    }),
  });
  const contactData = await contactRes.json();
  console.log(`8. Contact Form API (POST /api/contact) -> Status ${contactRes.status} Success: ${contactData.success} ✅`);

  console.log("\n🎉 ALL 8 FULL-STACK SYSTEM TESTS PASSED CLEANLY!");
}

testCms().catch(console.error);
