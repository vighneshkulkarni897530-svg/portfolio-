import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const targetUrl = searchParams.get("url");

  if (!targetUrl) {
    return new NextResponse("Missing url parameter", { status: 400 });
  }

  try {
    const res = await fetch(targetUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"
      },
      next: { revalidate: 300 } // Cache for 5 minutes
    });

    if (!res.ok) {
      return new NextResponse(`Target returned ${res.status}`, { status: res.status });
    }

    let html = await res.text();
    const origin = new URL(targetUrl).origin;
    const baseHref = targetUrl.endsWith("/") ? targetUrl : `${targetUrl}/`;

    // Rewrite root-relative URLs so scripts, stylesheets, fonts, and images load directly from target origin
    html = html.replace(/src="\/(?!\/)/g, `src="${origin}/`);
    html = html.replace(/href="\/(?!\/)/g, `href="${origin}/`);

    // Inject base href so any relative paths also resolve cleanly
    if (html.includes("<head>")) {
      html = html.replace("<head>", `<head><base href="${baseHref}">`);
    } else if (html.includes("<head ")) {
      html = html.replace(/<head[^>]*>/, `$&<base href="${baseHref}">`);
    } else {
      html = `<base href="${baseHref}">` + html;
    }

    // Strip frame-busting security tags
    html = html.replace(/<meta[^>]*http-equiv=["']X-Frame-Options["'][^>]*>/gi, "");
    html = html.replace(/<meta[^>]*http-equiv=["']Content-Security-Policy["'][^>]*>/gi, "");

    return new NextResponse(html, {
      status: 200,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "public, max-age=300, stale-while-revalidate=600"
      }
    });
  } catch (err: any) {
    return new NextResponse(`Failed to proxy preview: ${err.message}`, { status: 502 });
  }
}

