import styled from "styled-components";
import {Stock} from "@/app/interfaces/stock";

const StockContentWrapper = styled.div`
    display: flex;
    flex-direction: column;
    padding: 1.5rem;
    width: 250px;
    border-radius: 16px;
    background: white;
    box-shadow: 0 2px 12px rgba(0,0,0,0.08);
    border-top: 4px solid #6366f1;
    gap: 0.4rem;
    font-family: Inter, sans-serif;
    &:hover { transform: translateY(-5px);}
`;

const DateHeader = styled.h2`
    font-size: 1.25rem;
    font-weight: 700;
    color: #6366f1;
    margin-bottom: 1rem;
    text-transform: uppercase;
    letter-spacing: 0.15rem;
    text-align: center;
`;

const DataText = styled.p`
    font-size: 1.1rem;
    margin: 0.5rem 0;
    font-family: 'JetBrains Mono', monospace;
`;


export default function StockCard(props:Stock){
    const formattedDate = new window.Date(props.date).toLocaleDateString("en-US", {
        weekday: "long", month: "long", day: "numeric",
        timeZone: "UTC"
    });

    const change = props.close - props.open;
    const changePct = ((change / props.open) * 100).toFixed(2);
    const isUp = change >= 0;

    return(
        <StockContentWrapper className="stock-card">
            <DateHeader>{formattedDate}</DateHeader>
            <DataText style={{ color: isUp ? "#16a34a" : "#dc2626" }}>
                {isUp ? "▲" : "▼"} {Math.abs(change).toFixed(2)} ({changePct}%)
            </DataText>
            <DataText><strong>Close:</strong> ${props.close.toFixed(2)}</DataText>
            <DataText><strong>Open:</strong> ${props.open.toFixed(2)}</DataText>
            <DataText><strong>High:</strong> ${props.high.toFixed(2)}</DataText>
            <DataText><strong>Low:</strong> ${props.low.toFixed(2)}</DataText>
            <DataText><strong>Volume:</strong> {props.volume.toLocaleString()} shares</DataText>
        </StockContentWrapper>
    )
}
