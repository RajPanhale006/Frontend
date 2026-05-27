import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {

  console.log("Middleware Running");

  console.log(
    "Current Path:",
    request.nextUrl.pathname
  );

  return NextResponse.next();
}