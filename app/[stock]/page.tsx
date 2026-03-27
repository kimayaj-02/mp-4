"use client";

import {useParams} from "next/navigation";
import useSWR from "swr";
import StockCard from "../components/stockCard";
import styled from "styled-components";
import {Stock} from "@/app/interfaces/stock";
import Link from "next/link";

const StockContentWrapper = styled.main`
    max-width: 1200px;
    margin: 2rem auto;
    padding: 1rem 2rem;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
`;

const TickerName = styled.h1`
    font-size: 3.5rem;
    font-weight: 700;
    color: #111;
    margin-bottom: 0.25rem; 
    padding-bottom: 1rem;
`;

const StockCardsContainer = styled.div`
    display: flex;
    flex-flow: row wrap;
    gap: 1.5rem;
    justify-content: center;
    margin-top: 1rem;
`;

const BackButton = styled(Link)`
    background: #ffffff;
    color: #6366f1;
    border: 2px solid #6366f1;
    padding: 0.5rem 1rem;
    border-radius: 8px;
    text-decoration: none;
    font-weight: 600;
    font-size: 0.9rem;
    margin-top: 3rem;
    &:hover {
        background: #6366f1;
        color: white;
    }
`;

export default function TickerPage() {

    const params = useParams();

    const {data, error, isLoading} = useSWR(
        `/api/getStockData?ticker=${params.stock}`,
        async (url) =>
        {
            const res = await fetch(url);

            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.error || 'Failed to fetch');
            }
            return res.json();
        }
    );

    // Handle error and loading states
    if (error) return <div>Failed to load</div>;
    if (isLoading || !data) return <div>Loading market data...</div>;

    // If there is data, get the days otherwise an empty array.
    const stocks = data?.data || [];

    return (
        <StockContentWrapper>
            <TickerName>{params.stock}</TickerName>
            <StockCardsContainer>
                {
                    stocks.map((stock: Stock, i: number) =>
                        (
                            <StockCard
                                key={i}
                                ticker={stock.ticker}
                                date={stock.date}
                                open={stock.open}
                                close={stock.close}
                                high={stock.high}
                                low={stock.low}
                                volume={stock.volume}
                            />
                        )
                    )
                }
            </StockCardsContainer>
            <BackButton href="/">← Back to Search</BackButton>
        </StockContentWrapper>
    );
}