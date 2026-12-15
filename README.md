# xuweb

xuweb exists because param quote on media types kept going wrong in our scripts.

Param quote checks for media types (typescript, single file, no dependencies)

## Documentation

- [Usage](./USAGE.md)
- [Design](./DESIGN.md)
- [Releases](https://github.com/tahuq/xuweb/releases)
- [Wiki](https://github.com/tahuq/xuweb/wiki)

## Setup

```sh
npm install github:tahuq/xuweb
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx xuweb sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N types |
| `--no-output` | only the exit status matters |

## The problem

File extensions map to types differently across operating systems. That alone justifies a check. Add the fact that multipart boundaries must not appear inside any part body.

## Checks

- Browsers sniff content and may ignore a declared type unless nosniff is set.
- Type and subtype are case-insensitive, parameter values may not be.
- Application/octet-stream is the safe default for unknown binary data.
- Parameters like charset are part of the media type and change its meaning.

## Common questions

**Does it touch the original media types?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**CI friendly?**
Yes; exit status plus optional JSON.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

File extensions map to types differently across operating systems. Multipart boundaries must not appear inside any part body. Browsers sniff content and may ignore a declared type unless nosniff is set. Type and subtype are case-insensitive, parameter values may not be. Application/octet-stream is the safe default for unknown binary data. Parameters like charset are part of the media type and change its meaning.

## Example run

```
[FIXABLE] xuweb type=1 file extensions map to types differently across operating sy
[FIXABLE] xuweb type=2 multipart boundaries must not appear inside any part body
[FIXABLE] xuweb type=3 browsers sniff content and may ignore a declared type unless
[OK] xuweb type=4 type and subtype are case-insensitive, parameter values may 
[FIXABLE] xuweb type=5 application/octet-stream is the safe default for unknown bin
[FIXABLE] xuweb type=6 parameters like charset are part of the media type and chang
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Fails closed; options open it up. Everything is a command-line option.

## Releases

- No release yet.
