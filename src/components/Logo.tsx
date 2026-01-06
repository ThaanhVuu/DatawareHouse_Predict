import {JSX} from "react";
import Link from "next/link";

export default function Logo(): JSX.Element {
    return (
        <Link className="d-flex align-items-center text-decoration-none gap-2" href="/public">
            <span className="fw-bold fs-4 font-monospace">
                FIN<span className="text-success">TECH</span>
            </span>
        </Link>
    );
}