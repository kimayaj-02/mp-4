"use client";

import styled from "styled-components";
import {useState} from "react";
import Link from "next/link";

const PageWrapper = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
    background: #0B1E3A;
    gap: 0.5rem;
    font-family: 'Inter', sans-serif;
   
`;
const Title = styled.h1`
    font-size: 3.75rem;
    font-weight: 700;
    color: white;
    margin: 0;
`;

const Subtitle = styled.p`
    color: white;
    font-size: 1.5rem;
    margin-top: 1rem;
`;
const SearchInput = styled.input`
    padding: 0.75rem 1rem;
    border: 2px solid #e0e0e0;
    border-radius: 10px;
    font-size: 1rem;
    width: 280px;
    outline: none;
    &:focus {
        border-color: #6366f1;
    }
`;

const SearchButton = styled(Link)`
    background: #6366f1;
    color: white;
    padding: 0.75rem 2rem;
    border-radius: 10px;
    text-decoration: none;
    font-weight: 600;
    transition: background 0.2s ease-in-out;
    &:hover {
        background: #4f46e5;
    }
`;

export default function Home() {

  const [ticker, setTicker] = useState("");

  return (
      <PageWrapper>
        <Title>Stock Data Retriever</Title>
        <Subtitle>View recent stock prices & metrics for any company</Subtitle>
        <SearchInput type="text" value={ticker} placeholder="Enter ticker e.g. AAPL" onChange={(e) => setTicker(e.target.value.toUpperCase())}/>
        <SearchButton href={`/${ticker}`}>Search</SearchButton>
      </PageWrapper>
  );
}