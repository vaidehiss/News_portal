import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") || "top";
  const country = searchParams.get("country") || "in";

  const NEWSDATA_KEY = process.env.NEWSDATA_API_KEY;

  try {
    const url = `https://newsdata.io/api/1/latest?apikey=${NEWSDATA_KEY}&country=${country}&category=${category}&language=en`;
    const res = await fetch(url, { cache: "no-store" });
    const data = await res.json();

    const articles = (data.results || []).map((a: any) => ({
      title: a.title,
      description: a.description,
      url: a.link,
      urlToImage: a.image_url,
      publishedAt: a.pubDate,
      source: { name: a.source_name },
    }));

    return NextResponse.json({ articles });
  } catch (error) {
    return NextResponse.json({ articles: [], error: String(error) }, { status: 500 });
  }
}
