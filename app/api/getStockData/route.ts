
import {NextResponse} from "next/server";

export const dynamic = "force-dynamic";

const STOCK_API_KEY = process.env.API_KEY;

export async function GET(request:Request): Promise<NextResponse>{

    const {searchParams} = new URL(request.url);
    const ticker = searchParams.get("ticker");

    if(!ticker){
        return NextResponse.json({error: "No [ticker] provided"}, {status:400});
    }
    const today = new Date();
    const weekAgo = new Date();
    weekAgo.setDate(today.getDate() - 17);

    const dateFrom = weekAgo.toISOString().split("T")[0];
    const dateTo = today.toISOString().split("T")[0];

    const res = await fetch(
        `https://api.stockdata.org/v1/data/eod?symbols=${ticker}&date_from=${dateFrom}&date_to=${dateTo}&api_token=${STOCK_API_KEY}`
    );

    if(res.status !== 200){
        return NextResponse.json({error: "Failed to fetch data"}, {status:500});
    }

    const data = await res.json();

    return NextResponse.json(data);
}



