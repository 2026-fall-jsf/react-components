import { useState, type MouseEvent } from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";

const BITE_RADIUS = 36;
const MAX_BITES = 12;

type Bite = { id: number; cx: number; cy: number };

export const EgondurComponent = () => {
  const [bites, setBites] = useState<Bite[]>([]);

  const takeBite = (e: MouseEvent<SVGSVGElement>) => {
    if (bites.length >= MAX_BITES) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const scale = 200 / rect.width;
    const cx = (e.clientX - rect.left) * scale;
    const cy = (e.clientY - rect.top) * scale;
    if (Math.hypot(cx - 100, cy - 100) > 90) return;
    setBites([...bites, { id: bites.length, cx, cy }]);
  };

  return (
    <Card style={{ width: "18rem" }} className="text-center">
      <Card.Body>
        <Card.Title>Pizza</Card.Title>
        <svg
          viewBox="0 0 200 200"
          width="100%"
          onClick={takeBite}
          style={{ cursor: "pointer" }}
          role="img"
          aria-label="Pizza, click to take a bite"
        >
          <defs>
            <mask id="biteMask">
              <rect width="200" height="200" fill="white" />
              {bites.map((b) => (
                <circle key={b.id} cx={b.cx} cy={b.cy} r={BITE_RADIUS} fill="black" />
              ))}
            </mask>
          </defs>
          <g key={bites.length} mask="url(#biteMask)">
            <circle cx="100" cy="100" r="90" fill="#e0a040" />
            <circle cx="100" cy="100" r="78" fill="#f2c14e" />
            <circle cx="100" cy="100" r="74" fill="#e8553a" opacity="0.35" />
            {[[70, 70], [130, 80], [95, 125], [140, 130], [60, 120], [105, 55]].map(
              ([x, y], i) => (
                <circle key={i} cx={x} cy={y} r="12" fill="#b3261e" />
              )
            )}
          </g>
        </svg>
        <Card.Text className="mt-2">Bites taken: {bites.length}</Card.Text>
        <Button variant="secondary" onClick={() => setBites([])}>
          Reset pizza
        </Button>
      </Card.Body>
    </Card>
  );
};