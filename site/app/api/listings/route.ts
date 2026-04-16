import { NextResponse } from "next/server";
import type { ListingsResponse } from "@/lib/listings";

const BDS_API = process.env.BDS_API_URL ?? "http://localhost:3001";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const limit = searchParams.get("limit");
  const offset = searchParams.get("offset");
  const params = new URLSearchParams();
  if (limit != null) params.set("limit", limit);
  if (offset != null) params.set("offset", offset);
  const qs = params.toString();
  const url = qs ? `${BDS_API}/api/listings?${qs}` : `${BDS_API}/api/listings`;

  try {
    const res = await fetch(url, { next: { revalidate: 60 } });
    console.log('res',  res);
    if (!res.ok) {
      return NextResponse.json(
        { error: "BDS API error", status: res.status },
        { status: 502 }
      );
    }
    const body: ListingsResponse = await res.json();
    return NextResponse.json(body);
  } catch (e) {
    return NextResponse.json(
      { error: "Failed to fetch listings", detail: String(e) },
      { status: 502 }
    );
  }
}
