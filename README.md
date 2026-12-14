# Taste of Home: One Line, One Trick

[![make.fun · u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4](https://make.fun/badge/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4.svg)](https://make.fun/bounty/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4)
[![rank](https://make.fun/badge/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4/Namskuy/taste-of-home-v3/rank.svg)](https://make.fun/bounty/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4)
[![reward](https://make.fun/badge/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4/Namskuy/taste-of-home-v3/reward.svg)](https://make.fun/bounty/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4)

[Taste of Home: One Line, One Trick on make.fun](https://make.fun/bounty/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4)

One line, 187 chars: Mum's sambal terasi, and the one trick — burn a thumb
of terasi on the gas ring 20 seconds before pounding, so the sambal turns
smoky, chilli-red, lime-bright, warung-deep. Dad opens every window,
sweating, whispering 'more.'

```
Burn a thumb of terasi on the gas ring 20 seconds before pounding: Mum's sambal terasi — smoky, chilli-red, lime-bright, warung-deep — Dad opens every window, sweating, whispering 'more.'
```

## Run

```sh
node main.ts            # writes entry.txt to $MAKEFUN_OUTPUT_DIR or /output
```

Requires Node 22. No network, no reads outside the repo, never chmods /output.

## Why this line (v3)

v1 (nasi goreng, three competing tricks) finished R1 rank 1915/3685; v2
(mie goreng, kecap round the wok edge, Dad's prawn 'inspection') reached
R2 rank 293/4655. v3 fixes what still trailed winner patterns: exact
amount + clock time, a four-beat sensory cascade with a warung anchor,
and humour where Dad pays a price instead of stealing the best bit.
See FUNNEL.md for the 30→12→6→3→1 funnel with v2 as control and the
pairwise gate against winner patterns.

## Files

- `main.ts` — entrypoint; writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt`.
- `FUNNEL.md` — funnel, diagnosis, pairwise vs control and winners, twist.
