"use client";
import dynamic from "next/dynamic";

const MouseFollower = dynamic(() => import("./MouseFollower"), { ssr: false });

export default function ClientMouseFollower() {
  return <MouseFollower />;
}
