/* Solo para los ejemplos y extractos de Alfred incluidos en este archivo.
MIT License

Copyright (c) 2026 Luis Flores Godoy

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
// Resultados de ejemplos ficticios. El navegador solo los reproduce.
const datosAlfred = {
  "casos": {
    "lost-reply": {
      "format_version": 1,
      "program_version": "0.3.0",
      "case": "lost-reply",
      "fixture": "training-v1",
      "start": "2030-04-15T08:00:00Z",
      "now": "2030-04-15T10:00:00Z",
      "steps": [
        {
          "id": "R1",
          "action": "review",
          "check": "C01",
          "coverage": {
            "bulletin": true,
            "calendar": false
          },
          "state": "partial",
          "reason": "incomplete",
          "codes": [
            "C-17"
          ],
          "references": 2,
          "pages": [
            [
              "bulletin",
              1,
              "complete"
            ],
            [
              "calendar",
              1,
              "saved"
            ],
            [
              "calendar",
              2,
              "blocked"
            ]
          ],
          "observer": {
            "calls": 0,
            "received": 0,
            "confirmed": 0
          }
        },
        {
          "id": "R2",
          "action": "resume",
          "check": "C01",
          "coverage": {
            "bulletin": true,
            "calendar": true
          },
          "state": "complete",
          "reason": "ready_to_draft",
          "codes": [
            "C-17",
            "C-24"
          ],
          "references": 3,
          "pages": [
            [
              "calendar",
              2,
              "complete"
            ]
          ],
          "observer": {
            "calls": 0,
            "received": 0,
            "confirmed": 0
          }
        },
        {
          "id": "D1",
          "action": "draft",
          "request": "D1",
          "check": "C11",
          "coverage": {
            "bulletin": true,
            "calendar": true
          },
          "state": "draft",
          "reason": "draft_created",
          "notice": {
            "review_id": "R2",
            "version": 1,
            "recipient": "Training team",
            "body": "C-24 closes today at 14:00 UTC.",
            "delivery_id": null
          },
          "observer": {
            "calls": 0,
            "received": 0,
            "confirmed": 0
          }
        },
        {
          "id": "P1",
          "action": "approve",
          "request": "P1",
          "check": "C13",
          "coverage": {
            "bulletin": true,
            "calendar": true
          },
          "state": "approved",
          "reason": "approved",
          "notice": {
            "review_id": "R2",
            "version": 1,
            "recipient": "Training team",
            "body": "C-24 closes today at 14:00 UTC.",
            "delivery_id": null
          },
          "observer": {
            "calls": 0,
            "received": 0,
            "confirmed": 0
          }
        },
        {
          "id": "E1",
          "action": "send",
          "request": "E1",
          "check": "C15",
          "coverage": {
            "bulletin": true,
            "calendar": true
          },
          "state": "pending",
          "reason": "reply_lost",
          "notice": {
            "review_id": "R2",
            "version": 1,
            "recipient": "Training team",
            "body": "C-24 closes today at 14:00 UTC.",
            "delivery_id": "E1"
          },
          "observer": {
            "calls": 1,
            "received": 1,
            "confirmed": 0
          }
        },
        {
          "id": "V1",
          "action": "verify",
          "request": "V1",
          "check": "C15",
          "coverage": {
            "bulletin": true,
            "calendar": true
          },
          "state": "confirmed",
          "reason": "confirmed",
          "notice": {
            "review_id": "R2",
            "version": 1,
            "recipient": "Training team",
            "body": "C-24 closes today at 14:00 UTC.",
            "delivery_id": "E1"
          },
          "observer": {
            "calls": 1,
            "received": 1,
            "confirmed": 1
          }
        }
      ]
    },
    "normal": {
      "format_version": 1,
      "program_version": "0.3.0",
      "case": "normal",
      "fixture": "training-v1",
      "start": "2030-04-15T08:00:00Z",
      "now": "2030-04-15T10:00:00Z",
      "steps": [
        {
          "id": "R1",
          "action": "review",
          "check": "C01",
          "coverage": {
            "bulletin": true,
            "calendar": false
          },
          "state": "partial",
          "reason": "incomplete",
          "codes": [
            "C-17"
          ],
          "references": 2,
          "pages": [
            [
              "bulletin",
              1,
              "complete"
            ],
            [
              "calendar",
              1,
              "saved"
            ],
            [
              "calendar",
              2,
              "blocked"
            ]
          ],
          "observer": {
            "calls": 0,
            "received": 0,
            "confirmed": 0
          }
        },
        {
          "id": "R2",
          "action": "resume",
          "check": "C01",
          "coverage": {
            "bulletin": true,
            "calendar": true
          },
          "state": "complete",
          "reason": "ready_to_draft",
          "codes": [
            "C-17",
            "C-24"
          ],
          "references": 3,
          "pages": [
            [
              "calendar",
              2,
              "complete"
            ]
          ],
          "observer": {
            "calls": 0,
            "received": 0,
            "confirmed": 0
          }
        },
        {
          "id": "D1",
          "action": "draft",
          "request": "D1",
          "check": "C11",
          "coverage": {
            "bulletin": true,
            "calendar": true
          },
          "state": "draft",
          "reason": "draft_created",
          "notice": {
            "review_id": "R2",
            "version": 1,
            "recipient": "Training team",
            "body": "C-24 closes today at 14:00 UTC.",
            "delivery_id": null
          },
          "observer": {
            "calls": 0,
            "received": 0,
            "confirmed": 0
          }
        },
        {
          "id": "P1",
          "action": "approve",
          "request": "P1",
          "check": "C13",
          "coverage": {
            "bulletin": true,
            "calendar": true
          },
          "state": "approved",
          "reason": "approved",
          "notice": {
            "review_id": "R2",
            "version": 1,
            "recipient": "Training team",
            "body": "C-24 closes today at 14:00 UTC.",
            "delivery_id": null
          },
          "observer": {
            "calls": 0,
            "received": 0,
            "confirmed": 0
          }
        },
        {
          "id": "E1",
          "action": "send",
          "request": "E1",
          "check": "C15",
          "coverage": {
            "bulletin": true,
            "calendar": true
          },
          "state": "confirmed",
          "reason": "confirmed",
          "notice": {
            "review_id": "R2",
            "version": 1,
            "recipient": "Training team",
            "body": "C-24 closes today at 14:00 UTC.",
            "delivery_id": "E1"
          },
          "observer": {
            "calls": 1,
            "received": 1,
            "confirmed": 1
          }
        }
      ]
    },
    "blocked-retry": {
      "format_version": 1,
      "program_version": "0.3.0",
      "case": "blocked-retry",
      "fixture": "training-v1",
      "start": "2030-04-15T08:00:00Z",
      "now": "2030-04-15T10:00:00Z",
      "steps": [
        {
          "id": "R1",
          "action": "review",
          "check": "C01",
          "coverage": {
            "bulletin": true,
            "calendar": false
          },
          "state": "partial",
          "reason": "incomplete",
          "codes": [
            "C-17"
          ],
          "references": 2,
          "pages": [
            [
              "bulletin",
              1,
              "complete"
            ],
            [
              "calendar",
              1,
              "saved"
            ],
            [
              "calendar",
              2,
              "blocked"
            ]
          ],
          "observer": {
            "calls": 0,
            "received": 0,
            "confirmed": 0
          }
        },
        {
          "id": "R2",
          "action": "resume",
          "check": "C01",
          "coverage": {
            "bulletin": true,
            "calendar": true
          },
          "state": "complete",
          "reason": "ready_to_draft",
          "codes": [
            "C-17",
            "C-24"
          ],
          "references": 3,
          "pages": [
            [
              "calendar",
              2,
              "complete"
            ]
          ],
          "observer": {
            "calls": 0,
            "received": 0,
            "confirmed": 0
          }
        },
        {
          "id": "D1",
          "action": "draft",
          "request": "D1",
          "check": "C11",
          "coverage": {
            "bulletin": true,
            "calendar": true
          },
          "state": "draft",
          "reason": "draft_created",
          "notice": {
            "review_id": "R2",
            "version": 1,
            "recipient": "Training team",
            "body": "C-24 closes today at 14:00 UTC.",
            "delivery_id": null
          },
          "observer": {
            "calls": 0,
            "received": 0,
            "confirmed": 0
          }
        },
        {
          "id": "P1",
          "action": "approve",
          "request": "P1",
          "check": "C13",
          "coverage": {
            "bulletin": true,
            "calendar": true
          },
          "state": "approved",
          "reason": "approved",
          "notice": {
            "review_id": "R2",
            "version": 1,
            "recipient": "Training team",
            "body": "C-24 closes today at 14:00 UTC.",
            "delivery_id": null
          },
          "observer": {
            "calls": 0,
            "received": 0,
            "confirmed": 0
          }
        },
        {
          "id": "E1",
          "action": "send",
          "request": "E1",
          "check": "C15",
          "coverage": {
            "bulletin": true,
            "calendar": true
          },
          "state": "pending",
          "reason": "reply_lost",
          "notice": {
            "review_id": "R2",
            "version": 1,
            "recipient": "Training team",
            "body": "C-24 closes today at 14:00 UTC.",
            "delivery_id": "E1"
          },
          "observer": {
            "calls": 1,
            "received": 1,
            "confirmed": 0
          }
        },
        {
          "id": "E1-again",
          "action": "replay",
          "request": "E1",
          "check": "C14",
          "coverage": {
            "bulletin": true,
            "calendar": true
          },
          "state": "pending",
          "reason": "historical_response",
          "notice": {
            "review_id": "R2",
            "version": 1,
            "recipient": "Training team",
            "body": "C-24 closes today at 14:00 UTC.",
            "delivery_id": "E1"
          },
          "observer": {
            "calls": 1,
            "received": 1,
            "confirmed": 0
          }
        },
        {
          "id": "E2",
          "action": "send",
          "request": "E2",
          "check": "C14",
          "coverage": {
            "bulletin": true,
            "calendar": true
          },
          "state": "pending",
          "reason": "send_blocked",
          "notice": {
            "review_id": "R2",
            "version": 1,
            "recipient": "Training team",
            "body": "C-24 closes today at 14:00 UTC.",
            "delivery_id": "E1"
          },
          "observer": {
            "calls": 1,
            "received": 1,
            "confirmed": 0
          }
        },
        {
          "id": "V1",
          "action": "verify",
          "request": "V1",
          "check": "C15",
          "coverage": {
            "bulletin": true,
            "calendar": true
          },
          "state": "confirmed",
          "reason": "confirmed",
          "notice": {
            "review_id": "R2",
            "version": 1,
            "recipient": "Training team",
            "body": "C-24 closes today at 14:00 UTC.",
            "delivery_id": "E1"
          },
          "observer": {
            "calls": 1,
            "received": 1,
            "confirmed": 1
          }
        }
      ]
    },
    "unavailable": {
      "format_version": 1,
      "program_version": "0.3.0",
      "case": "unavailable",
      "fixture": "training-v1",
      "start": "2030-04-15T08:00:00Z",
      "now": "2030-04-15T10:00:00Z",
      "steps": [
        {
          "id": "R1",
          "action": "review",
          "check": "C01",
          "coverage": {
            "bulletin": true,
            "calendar": false
          },
          "state": "partial",
          "reason": "incomplete",
          "codes": [
            "C-17"
          ],
          "references": 2,
          "pages": [
            [
              "bulletin",
              1,
              "complete"
            ],
            [
              "calendar",
              1,
              "saved"
            ],
            [
              "calendar",
              2,
              "blocked"
            ]
          ],
          "observer": {
            "calls": 0,
            "received": 0,
            "confirmed": 0
          }
        },
        {
          "id": "R2",
          "action": "resume",
          "check": "C01",
          "coverage": {
            "bulletin": true,
            "calendar": true
          },
          "state": "complete",
          "reason": "ready_to_draft",
          "codes": [
            "C-17",
            "C-24"
          ],
          "references": 3,
          "pages": [
            [
              "calendar",
              2,
              "complete"
            ]
          ],
          "observer": {
            "calls": 0,
            "received": 0,
            "confirmed": 0
          }
        },
        {
          "id": "D1",
          "action": "draft",
          "request": "D1",
          "check": "C11",
          "coverage": {
            "bulletin": true,
            "calendar": true
          },
          "state": "draft",
          "reason": "draft_created",
          "notice": {
            "review_id": "R2",
            "version": 1,
            "recipient": "Training team",
            "body": "C-24 closes today at 14:00 UTC.",
            "delivery_id": null
          },
          "observer": {
            "calls": 0,
            "received": 0,
            "confirmed": 0
          }
        },
        {
          "id": "P1",
          "action": "approve",
          "request": "P1",
          "check": "C13",
          "coverage": {
            "bulletin": true,
            "calendar": true
          },
          "state": "approved",
          "reason": "approved",
          "notice": {
            "review_id": "R2",
            "version": 1,
            "recipient": "Training team",
            "body": "C-24 closes today at 14:00 UTC.",
            "delivery_id": null
          },
          "observer": {
            "calls": 0,
            "received": 0,
            "confirmed": 0
          }
        },
        {
          "id": "E1",
          "action": "send",
          "request": "E1",
          "check": "C15",
          "coverage": {
            "bulletin": true,
            "calendar": true
          },
          "state": "pending",
          "reason": "reply_lost",
          "notice": {
            "review_id": "R2",
            "version": 1,
            "recipient": "Training team",
            "body": "C-24 closes today at 14:00 UTC.",
            "delivery_id": "E1"
          },
          "observer": {
            "calls": 1,
            "received": 1,
            "confirmed": 0
          }
        },
        {
          "id": "V1",
          "action": "verify",
          "request": "V1",
          "check": "C16",
          "coverage": {
            "bulletin": true,
            "calendar": true
          },
          "state": "pending",
          "reason": "inbox_unavailable",
          "notice": {
            "review_id": "R2",
            "version": 1,
            "recipient": "Training team",
            "body": "C-24 closes today at 14:00 UTC.",
            "delivery_id": "E1"
          },
          "observer": {
            "calls": 1,
            "received": 1,
            "confirmed": 0
          }
        }
      ]
    },
    "edited": {
      "format_version": 1,
      "program_version": "0.3.0",
      "case": "edited",
      "fixture": "training-v1",
      "start": "2030-04-15T08:00:00Z",
      "now": "2030-04-15T10:00:00Z",
      "steps": [
        {
          "id": "R1",
          "action": "review",
          "check": "C01",
          "coverage": {
            "bulletin": true,
            "calendar": false
          },
          "state": "partial",
          "reason": "incomplete",
          "codes": [
            "C-17"
          ],
          "references": 2,
          "pages": [
            [
              "bulletin",
              1,
              "complete"
            ],
            [
              "calendar",
              1,
              "saved"
            ],
            [
              "calendar",
              2,
              "blocked"
            ]
          ],
          "observer": {
            "calls": 0,
            "received": 0,
            "confirmed": 0
          }
        },
        {
          "id": "R2",
          "action": "resume",
          "check": "C01",
          "coverage": {
            "bulletin": true,
            "calendar": true
          },
          "state": "complete",
          "reason": "ready_to_draft",
          "codes": [
            "C-17",
            "C-24"
          ],
          "references": 3,
          "pages": [
            [
              "calendar",
              2,
              "complete"
            ]
          ],
          "observer": {
            "calls": 0,
            "received": 0,
            "confirmed": 0
          }
        },
        {
          "id": "D1",
          "action": "draft",
          "request": "D1",
          "check": "C11",
          "coverage": {
            "bulletin": true,
            "calendar": true
          },
          "state": "draft",
          "reason": "draft_created",
          "notice": {
            "review_id": "R2",
            "version": 1,
            "recipient": "Training team",
            "body": "C-24 closes today at 14:00 UTC.",
            "delivery_id": null
          },
          "observer": {
            "calls": 0,
            "received": 0,
            "confirmed": 0
          }
        },
        {
          "id": "P1",
          "action": "approve",
          "request": "P1",
          "check": "C13",
          "coverage": {
            "bulletin": true,
            "calendar": true
          },
          "state": "approved",
          "reason": "approved",
          "notice": {
            "review_id": "R2",
            "version": 1,
            "recipient": "Training team",
            "body": "C-24 closes today at 14:00 UTC.",
            "delivery_id": null
          },
          "observer": {
            "calls": 0,
            "received": 0,
            "confirmed": 0
          }
        },
        {
          "id": "M1",
          "action": "edit",
          "request": "M1",
          "check": "C13",
          "coverage": {
            "bulletin": true,
            "calendar": true
          },
          "state": "draft",
          "reason": "approval_required",
          "notice": {
            "review_id": "R2",
            "version": 2,
            "recipient": "Training team",
            "body": "C-24 closes at 14:00 UTC today. Please review.",
            "delivery_id": null
          },
          "observer": {
            "calls": 0,
            "received": 0,
            "confirmed": 0
          }
        },
        {
          "id": "E1",
          "action": "send",
          "request": "E1",
          "check": "C13",
          "coverage": {
            "bulletin": true,
            "calendar": true
          },
          "state": "draft",
          "reason": "send_blocked",
          "notice": {
            "review_id": "R2",
            "version": 2,
            "recipient": "Training team",
            "body": "C-24 closes at 14:00 UTC today. Please review.",
            "delivery_id": null
          },
          "observer": {
            "calls": 0,
            "received": 0,
            "confirmed": 0
          }
        }
      ]
    },
    "discard": {
      "format_version": 1,
      "program_version": "0.3.0",
      "case": "discard",
      "fixture": "training-v1",
      "start": "2030-04-15T08:00:00Z",
      "now": "2030-04-15T10:00:00Z",
      "steps": [
        {
          "id": "R1",
          "action": "review",
          "check": "C01",
          "coverage": {
            "bulletin": true,
            "calendar": false
          },
          "state": "partial",
          "reason": "incomplete",
          "codes": [
            "C-17"
          ],
          "references": 2,
          "pages": [
            [
              "bulletin",
              1,
              "complete"
            ],
            [
              "calendar",
              1,
              "saved"
            ],
            [
              "calendar",
              2,
              "blocked"
            ]
          ],
          "observer": {
            "calls": 0,
            "received": 0,
            "confirmed": 0
          }
        },
        {
          "id": "R2",
          "action": "resume",
          "check": "C01",
          "coverage": {
            "bulletin": true,
            "calendar": true
          },
          "state": "complete",
          "reason": "ready_to_draft",
          "codes": [
            "C-17",
            "C-24"
          ],
          "references": 3,
          "pages": [
            [
              "calendar",
              2,
              "complete"
            ]
          ],
          "observer": {
            "calls": 0,
            "received": 0,
            "confirmed": 0
          }
        },
        {
          "id": "D1",
          "action": "draft",
          "request": "D1",
          "check": "C11",
          "coverage": {
            "bulletin": true,
            "calendar": true
          },
          "state": "draft",
          "reason": "draft_created",
          "notice": {
            "review_id": "R2",
            "version": 1,
            "recipient": "Training team",
            "body": "C-24 closes today at 14:00 UTC.",
            "delivery_id": null
          },
          "observer": {
            "calls": 0,
            "received": 0,
            "confirmed": 0
          }
        },
        {
          "id": "X1",
          "action": "discard",
          "request": "X1",
          "check": "C12",
          "coverage": {
            "bulletin": true,
            "calendar": true
          },
          "state": "discarded",
          "reason": "discarded",
          "notice": {
            "review_id": "R2",
            "version": 1,
            "recipient": "Training team",
            "body": "C-24 closes today at 14:00 UTC.",
            "delivery_id": null
          },
          "observer": {
            "calls": 0,
            "received": 0,
            "confirmed": 0
          }
        }
      ]
    },
    "empty": {
      "format_version": 1,
      "program_version": "0.3.0",
      "case": "empty",
      "fixture": "empty-v1",
      "start": "2030-04-15T08:00:00Z",
      "now": "2030-04-15T10:00:00Z",
      "steps": [
        {
          "id": "R1",
          "action": "review",
          "check": "C08",
          "coverage": {
            "bulletin": true,
            "calendar": true
          },
          "state": "complete",
          "reason": "no_notices",
          "codes": [],
          "references": 0,
          "pages": [
            [
              "bulletin",
              1,
              "complete"
            ],
            [
              "calendar",
              1,
              "complete"
            ]
          ],
          "observer": {
            "calls": 0,
            "received": 0,
            "confirmed": 0
          }
        }
      ]
    },
    "incomplete-empty": {
      "format_version": 1,
      "program_version": "0.3.0",
      "case": "incomplete-empty",
      "fixture": "empty-v1",
      "start": "2030-04-15T08:00:00Z",
      "now": "2030-04-15T10:00:00Z",
      "steps": [
        {
          "id": "R1",
          "action": "review",
          "check": "C08",
          "coverage": {
            "bulletin": true,
            "calendar": false
          },
          "state": "partial",
          "reason": "incomplete",
          "codes": [],
          "references": 0,
          "pages": [
            [
              "bulletin",
              1,
              "complete"
            ],
            [
              "calendar",
              1,
              "blocked"
            ]
          ],
          "observer": {
            "calls": 0,
            "received": 0,
            "confirmed": 0
          }
        }
      ]
    }
  },
  "pruebas": {
    "C01": {
      "archivo": "tests/test_review.py",
      "codigo": "def test_c01_resume_reads_only_the_pending_page(self):\n    first = review(self.work, \"R1\", fail=\"calendar:2\")\n    self.assertEqual((first[\"references\"], len(first[\"notices\"])), (2, 1))\n    self.assertEqual(first[\"decision\"], \"incomplete\")\n    self.assertEqual(first[\"sources\"][\"calendar\"][\"next_page\"], 2)\n    with patch.object(engine, \"read_page\", wraps=engine.read_page) as reader:\n        second = review(self.work, \"R2\")\n    reader.assert_called_once()\n    self.assertEqual(reader.call_args.args[1:], (2, 1))\n    self.assertEqual(second[\"pages\"], [{\"source\": \"calendar\", \"page\": 2, \"outcome\": \"complete\"}])\n    self.assertEqual((second[\"references\"], len(second[\"notices\"])), (3, 2))\n    self.assertTrue(second[\"complete\"])\n    self.assertEqual(second[\"candidate\"], \"C-24\")\n    self.assertEqual(second[\"notices\"][1][\"evidence\"][0][\"request_id\"], \"R2\")"
    },
    "C08": {
      "archivo": "tests/test_review.py",
      "codigo": "def test_c08_two_zeros_have_different_meanings(self):\n    self.files()\n    failed = self.run_read(fail=\"calendar:1\")\n    empty = self.run_read(\"R2\")\n    self.assertEqual((failed[\"references\"], empty[\"references\"]), (0, 0))\n    self.assertEqual((failed[\"decision\"], empty[\"decision\"]), (\"incomplete\", \"no_notices\"))"
    },
    "C11": {
      "archivo": "tests/test_delivery.py",
      "codigo": "def test_c11_draft_requires_a_complete_review(self):\n    self.assertEqual(status(self.work)[\"state\"], \"no_draft\")\n    result = act(self.work, \"draft\", \"D0\")\n    self.assertEqual(result[\"outcome\"], \"no_eligible_notice\")\n    self.assertEqual(status(self.work)[\"state\"], \"no_draft\")\n    self.counts(0, 0, 0)\n\n    self.assertEqual(review(self.work, \"R2\")[\"candidate\"], \"C-24\")\n    draft = act(self.work, \"draft\", \"D1\")\n    self.assertEqual(draft[\"state\"], \"draft\")\n    self.assertEqual(draft[\"review_id\"], \"R2\")\n    self.counts(0, 0, 0)"
    },
    "C12": {
      "archivo": "tests/test_delivery.py",
      "codigo": "def test_c12_unapproved_then_discarded(self):\n    self.draft()\n    blocked = act(self.work, \"send\", \"E0\", version=1)\n    self.assertEqual(blocked[\"outcome\"], \"send_blocked\")\n    act(self.work, \"discard\", \"X1\", version=1)\n    act(self.work, \"approve\", \"P1\", version=1)\n    act(self.work, \"send\", \"E1\", version=1)\n    act(self.work, \"draft\", \"D2\")\n    self.assertEqual(status(self.work)[\"state\"], \"discarded\")\n    self.counts(0, 0, 0)"
    },
    "C13": {
      "archivo": "tests/test_delivery.py",
      "codigo": "def test_c13_edit_requires_approval_even_if_text_is_restored(self):\n    old = self.approve()\n    edit = act(self.work, \"edit\", \"M1\", text=\"New text\", version=1)\n    self.assertEqual(edit[\"state\"], \"draft\")\n    self.assertEqual(edit[\"version\"], 2)\n    act(self.work, \"send\", \"E1\", version=2)\n    act(self.work, \"edit\", \"M2\", version=2, text=old[\"body\"])\n    self.assertEqual(act(self.work, \"approve\", \"P1\", version=1), old)\n    act(self.work, \"send\", \"E2\", version=1)\n    act(self.work, \"send\", \"E3\", version=3)\n    self.counts(0, 0, 0)\n    act(self.work, \"approve\", \"P2\", version=3)\n    act(self.work, \"send\", \"E4\", version=3)\n    self.counts(1, 1, 1)"
    },
    "C14": {
      "archivo": "tests/test_delivery.py",
      "codigo": "def test_c14_double_click_while_delivery_is_pending(self):\n    self.approve()\n    sent = act(self.work, \"send\", \"E1\", version=1, lose_reply=True)\n    self.assertEqual(sent[\"state\"], \"pending\")\n    replay = act(self.work, \"send\", \"E1\", version=1, lose_reply=True)\n    self.assertEqual(replay, sent)\n    retry = act(self.work, \"send\", \"E2\", version=1)\n    self.assertEqual(retry[\"outcome\"], \"send_blocked\")\n    self.assertEqual((retry[\"delivery_id\"], retry[\"state\"]), (\"E1\", \"pending\"))\n    self.counts(1, 1, 0)"
    },
    "C15": {
      "archivo": "tests/test_delivery.py",
      "codigo": "def test_c15_lost_reply_and_repeated_checks(self):\n    self.approve()\n    sent = act(self.work, \"send\", \"E1\", version=1, lose_reply=True)\n    self.assertEqual(sent[\"state\"], \"pending\")\n    self.counts(1, 1, 0)\n    self.assertEqual(act(self.work, \"send\", \"E1\", version=1, lose_reply=True), sent)\n    act(self.work, \"send\", \"E2\", version=1)\n    first = act(self.work, \"verify\", \"V1\")\n    self.assertEqual(first[\"state\"], \"confirmed\")\n    self.assertEqual(act(self.work, \"verify\", \"V1\"), first)\n    self.assertEqual(act(self.work, \"verify\", \"V2\")[\"outcome\"], \"already_confirmed\")\n    self.counts(1, 1, 1)"
    },
    "C16": {
      "archivo": "tests/test_delivery.py",
      "codigo": "def test_c16_unreachable_then_available_history_is_immutable(self):\n    self.approve()\n    act(self.work, \"send\", \"E1\", version=1, lose_reply=True)\n    failed = act(self.work, \"verify\", \"V1\", unavailable=True)\n    self.assertEqual(failed[\"outcome\"], \"inbox_unavailable\")\n    self.assertEqual(act(self.work, \"verify\", \"V1\", unavailable=True), failed)\n    self.counts(1, 1, 0)\n    self.assertEqual(act(self.work, \"verify\", \"V2\")[\"state\"], \"confirmed\")\n    self.assertEqual(act(self.work, \"verify\", \"V1\", unavailable=True), failed)\n    self.assertEqual(status(self.work)[\"state\"], \"confirmed\")\n    self.counts(1, 1, 1)"
    }
  }
};
