import { useState } from "react";

export default function Test() {
	const [x, setX] = useState(1);
	return <div>{x}</div>;
}
