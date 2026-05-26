import { NextResponse } from "next/server";

/**
 * ORION CV Health Check API V3
 * ----------------------------
 * Production-grade monitoring endpoint
 */

export async function GET() {
  const timestamp = new Date().toISOString();

  return NextResponse.json({
    status: "ok",

    service: "orion-cv-intelligence",

    version: "v1",

    timestamp,

    uptime: process.uptime(),

    environment: process.env.NODE_ENV,

    runtime: "node",

    memory: {
      used: process.memoryUsage().heapUsed,
      total: process.memoryUsage().heapTotal,
    },
  });
}
