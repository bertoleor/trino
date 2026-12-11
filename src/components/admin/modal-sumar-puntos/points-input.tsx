/* eslint-disable sort-imports -- reason ticket: style/import-order */
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface PointsInputProps {
	points: string;
	onChange: (value: string) => void;
	isDescontar: boolean;
	onAddQuick: (amount: number) => void;
}

const QUICK = [
	{ label: "+500", amount: 500 },
	{ label: "+1.000", amount: 1000 },
	{ label: "+2.500", amount: 2500 },
	{ label: "+5.000", amount: 5000 },
];

const NUMBERS = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];

export function PointsInput({ points, onChange, isDescontar, onAddQuick }: PointsInputProps) {
	return (
		<Card className="shadow-pop-sm">
			<CardHeader>
				<CardTitle>Cantidad de puntos</CardTitle>
			</CardHeader>
			<CardContent className="pt-4">
				<div className="flex items-center gap-3">
					<Input
						type="number"
						value={points}
						onChange={(e) => onChange(e.target.value.replace(/[^0-9]/g, ""))}
						placeholder="0"
						className="w-32"
					/>
					<div className="flex flex-wrap gap-2">
						{["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((n) => (
							<Button
								key={n}
								variant="outline"
								size="sm"
								data-key={n}
								onClick={() => onChange(points + n)}
							>
								{n}
							</Button>
						))}
						{QUICK.map((btn) => (
							<Button
								key={btn.label}
								variant="outline"
								size="sm"
								data-key={btn.label}
								onClick={() => onAddQuick(btn.amount)}
							>
								{btn.label}
							</Button>
						))}
						<Button
							key="clear"
							variant="outline"
							size="sm"
							data-key="CLEAR"
							onClick={() => onChange("")}
						>
							CLEAR
						</Button>
						<Button
							key="backspace"
							variant="outline"
							size="sm"
							data-key="BACKSPACE"
							onClick={() => onChange(points.slice(0, -1))}
						>
							BACKSPACE
						</Button>
					</div>
				</div>
				<p className="mt-3 text-xs text-[var(--text-primary)]/50">
					Ingresá la cantidad a {isDescontar ? "descontar" : "acreditar"}.
				</p>
			</CardContent>
		</Card>
	);
}
