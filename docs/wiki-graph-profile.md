# Concept Network profiling

The opt-in test builds 1,000 nodes and 3,000 unique edges. It opens a global graph, simulates 90 pan and zoom frames, checks idle drawing, and opens and hides the graph eight more times. It also interrupts a one-hop layout and checks Worker disposal.

```sh
ZOTERO_PLUGIN_ZOTERO_BIN_PATH=/Applications/Zotero.app/Contents/MacOS/zotero \
  SAPIENTIA_TEST_ENTRY=test/wiki-graph \
  SAPIENTIA_WIKI_GRAPH_PROFILE=/tmp/sapientia-graph-profile.json npm test
```

The benchmark used Zotero 10.0.9 on macOS 27.3 (26C5035r), an Apple M1 Pro with 16 GiB of RAM, an 800 × 450 CSS px graph, and WebGL2 enabled in the isolated test profile.

| Measurement                                | Result                                                           |
| ------------------------------------------ | ---------------------------------------------------------------- |
| ForceAtlas2 Worker round trip              | 126.7 ms                                                         |
| Cold renderer open                         | 106.5 ms                                                         |
| Eight cached reopens                       | 71.5–85.1 ms each, zero layout Workers                           |
| Pan and zoom frame intervals               | 16.67 ms median, 17.42 ms p95, 30.43 ms maximum                  |
| WebGL draws                                | 271 during interaction, zero in a 500 ms idle window             |
| Canvases                                   | Seven while open, zero after each hide                           |
| Workers                                    | Two started and two terminated, including one interrupted layout |
| Process RSS and allocated heap at baseline | 406 MiB RSS, 236 MiB heap                                        |
| Immediately after eight reopens            | 645 MiB RSS, 438 MiB heap                                        |
| After 500 ms idle                          | 473 MiB RSS, 299 MiB heap                                        |
| After Gecko memory minimization            | 478 MiB RSS, 266 MiB heap                                        |

Memory measurements cover the whole Zotero process. The test verifies that Workers and canvases are disposed on each hide. The memory readings describe a single run on this machine.
