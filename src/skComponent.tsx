import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { useState } from "react";

const STARTING_BALANCE = 100_000;
const SPIN_COST = 1_000;
const JACKPOT_PAYOUT = 1_000_000;
const JACKPOT_CHANCE = 0.005; // 0.5%
const SPIN_ANIMATION_MS = 1_000;

// "7" is the jackpot symbol, the rest are just for show...
const symbols = ["7", "🍒", "🍋", "🍊", "🍇", "🔔", "⭐"];

const randomSymbol = () => symbols[Math.floor(Math.random() * symbols.length)];

const randomReels = () => [
  randomSymbol(),
  randomSymbol(),
  randomSymbol(),
];

const isJackpotReels = (reels: string[]) => reels.every(
  x => x === "7"
);

// Decide the outcome first (exactly 0.5% jackpot), then pick reels to match...
const spinResult = () => {

  if (Math.random() < JACKPOT_CHANCE) {
    return ["7", "7", "7"];
  }

  let reels = randomReels();

  while (isJackpotReels(reels)) {
    reels = randomReels();
  }

  return reels;
};

export const SkComponent = () => {
  //
  // React hooks, useState, useEffect, useNav, b, b, blah...
  //
  const [balance, setBalance] = useState(STARTING_BALANCE);
  const [reels, setReels] = useState(["7", "7", "7"]);
  const [spinning, setSpinning] = useState(false);
  const [spinCount, setSpinCount] = useState(0);

  //
  // Calculated or derived state, and other helper functions and code...
  //
  const isJackpot = spinCount > 0 && !spinning && isJackpotReels(reels);
  const canSpin = !spinning && balance >= SPIN_COST;

  const message = spinning
    ? "Spinning..."
    : spinCount === 0
      ? `Spin for $${SPIN_COST.toLocaleString()}, hit 777 to win $${JACKPOT_PAYOUT.toLocaleString()}!`
      : isJackpot
        ? `JACKPOT ! ! ! You won $${JACKPOT_PAYOUT.toLocaleString()}!`
        : balance < SPIN_COST
          ? "Out of money... game over."
          : "No luck, try again..."
  ;

  const spin = () => {

    if (!canSpin) {
      return;
    }

    setBalance(b => b - SPIN_COST);
    setSpinning(true);

    // Shuffle the reels for a bit so it looks like a slot machine...
    const shuffle = setInterval(
      () => setReels(randomReels()),
      80,
    );

    setTimeout(
      () => {
        clearInterval(shuffle);

        const finalReels = spinResult();

        setReels(finalReels);
        setSpinCount(c => c + 1);
        setSpinning(false);

        if (isJackpotReels(finalReels)) {
          setBalance(b => b + JACKPOT_PAYOUT);
        }
      },
      SPIN_ANIMATION_MS,
    );
  };

  //
  // Return the jsx...
  //
  return (
    <Card
      className="mb-3"
    >
      <Card.Body>
        <Card.Title>
          Slot machine...
        </Card.Title>
        <h4>
          Balance: ${ balance.toLocaleString() }
        </h4>
        <div
          className="d-flex flex-row gap-2 my-3"
        >
          {
            reels.map(
              (x, i) => (
                <div
                  key={i}
                  className={`border rounded d-flex align-items-center justify-content-center fw-bold ${isJackpot ? "border-warning bg-warning-subtle text-danger" : "bg-light"}`}
                  style={
                    {
                      width: 80,
                      height: 80,
                      fontSize: "2.5rem",
                    }
                  }
                >
                  {x}
                </div>
              )
            )
          }
        </div>
        <p
          className={isJackpot ? "fw-bold text-success" : "text-muted"}
        >
          {message}
        </p>
        <div
          className="d-flex flex-row gap-2"
        >
          <Button
            variant="primary"
            disabled={!canSpin}
            onClick={spin}
          >
            Spin (${ SPIN_COST.toLocaleString() })
          </Button>
          <Button
            variant="outline-secondary"
            disabled={spinning}
            onClick={
              () => {
                setBalance(STARTING_BALANCE);
                setReels(["7", "7", "7"]);
                setSpinCount(0);
              }
            }
          >
            Reset
          </Button>
        </div>
        <small
          className="text-muted d-block mt-2"
        >
          Spins: {spinCount}
        </small>
      </Card.Body>
    </Card>
  );

};
