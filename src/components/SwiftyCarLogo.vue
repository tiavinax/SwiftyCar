<template>
  <div class="brand" role="img" aria-label="SwiftyCar — Louez, roulez, en toute liberté">
    <svg class="brand-car" viewBox="0 0 240 112" aria-hidden="true">
      <path d="M16 25h57M4 43h63M23 61h45" class="speed" />
      <path
        d="m68 72 15-31c4-9 11-14 22-16l43-8c10-2 19 1 26 8l24 24 20 8c7 3 11 9 11 17v13h-18a20 20 0 0 0-39 0h-65a20 20 0 0 0-39 0H49V75c0-3 7-3 19-3Z"
        class="car-body"
      />
      <path d="m99 42 10-14 39-7c7-1 12 0 17 5l16 16H99Z" class="window" />
      <circle cx="89" cy="88" r="12" class="wheel" />
      <circle cx="192" cy="88" r="12" class="wheel" />
      <path d="M67 70h153" class="trim" />
    </svg>
    <strong>SwiftyCar</strong>
    <span>Louez, roulez, en toute liberté</span>
  </div>
</template>

<style scoped>
.brand {
  display: flex;
  flex-direction: column;
  align-items: center;
  color: var(--swifty-navy);
  text-align: center;
}

.brand-car {
  width: min(210px, 60vw);
  height: auto;
  margin-bottom: -8px;
}

.speed,
.car-body,
.trim {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 7;
}

.window {
  fill: var(--swifty-info-soft);
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: 5;
}

.wheel {
  fill: var(--swifty-white);
  stroke: currentColor;
  stroke-width: 7;
}

strong {
  font-size: clamp(2rem, 9vw, 3.1rem);
  font-style: italic;
  letter-spacing: -0.07em;
  line-height: 1;
}

span {
  margin-top: 0.55rem;
  color: var(--swifty-navy);
  font-size: 0.95rem;
}
</style>
