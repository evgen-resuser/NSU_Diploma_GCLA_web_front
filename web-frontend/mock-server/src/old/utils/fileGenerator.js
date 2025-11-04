const MAX_LEN = 1500;

const STRINGS = [
  "[2025-03-18T14:07:30.688+0000][0.093s][debug][gc,phases      ] Phase 1: Weak Processing 0.149ms",
  "[2025-03-18T14:07:30.688+0000][0.093s][debug][gc,phases,start] Phase 1: Class Unloading and Cleanup",
  "[2025-03-18T14:07:30.688+0000][0.093s][debug][gc,phases,start] ClassLoaderData",
  "[2025-03-18T14:07:30.688+0000][0.093s][debug][gc,phases      ] ClassLoaderData 0.004ms",
  "[2025-03-18T14:07:30.688+0000][0.093s][debug][gc,phases,start] Trigger cleanups",
  "[2025-03-18T14:07:30.688+0000][0.093s][debug][gc,phases      ] Trigger cleanups 0.003ms",
  "[2025-03-18T14:07:30.688+0000][0.093s][debug][gc,phases      ] Phase 1: Class Unloading and Cleanup 0.095ms",
  "[2025-03-18T14:07:30.688+0000][0.093s][debug][gc,phases,start] Report Object Count",
  "[2025-03-18T14:07:30.688+0000][0.093s][debug][gc,phases      ] Report Object Count 0.004ms",
  "[2025-03-18T14:07:30.688+0000][0.093s][info ][gc,phases      ] Phase 1: Mark live objects 1.197ms",
  "[2025-03-18T14:07:30.691+0000][0.096s][debug][gc,heap        ] Uncommittable regions after shrink: 114",
  "[2025-03-18T14:07:30.691+0000][0.096s][debug][gc,ihop        ] Target occupancy update: old: 528482304B, new: 58720256B",
  "[2025-03-18T14:07:30.691+0000][0.096s][debug][gc,task        ] G1 Service Thread (G1 Uncommit Region Task) (register)",
  "[2025-03-18T14:07:30.691+0000][0.096s][debug][gc,task,start  ] G1 Service Thread (G1 Uncommit Region Task) (run)",
  "[2025-03-18T14:07:30.691+0000][0.096s][debug][gc,alloc,stats ] Old generation allocation in the last mutator period, old gen allocated: 0B, humongous allocated: 0B,old gen growth: 0B.",
  "[2025-03-18T14:07:30.691+0000][0.096s][info ][gc,heap        ] Eden regions: 2->0(3)",
  "[2025-03-18T14:07:30.691+0000][0.096s][info ][gc,heap        ] Survivor regions: 0->0(0)",
  "[2025-03-18T14:07:30.691+0000][0.096s][info ][gc,heap        ] Old regions: 0->2",
  "[2025-03-18T14:07:30.691+0000][0.096s][info ][gc,heap        ] Archive regions: 2->2",
  "[2025-03-18T14:07:30.691+0000][0.096s][info ][gc,heap        ] Humongous regions: 0->0",
  "[2025-03-18T14:07:30.691+0000][0.096s][info ][gc,metaspace   ] Metaspace: 1002K(1152K)->1002K(1152K) NonClass: 914K(1024K)->914K(1024K) Class: 88K(128K)->88K(128K)",
  "[2025-03-18T14:07:30.691+0000][0.096s][debug][gc,heap        ] Heap after GC invocations=1 (full 1):",
  "[2025-03-18T14:07:30.691+0000][0.096s][debug][gc,heap        ]  garbage-first heap   total 57344K, used 6255K [0x000000060bc00000, 0x0000000800000000)",
  "[2025-03-18T14:07:30.693+0000][0.098s][debug][gc,phases,ref  ] Reference Processing: 0.0ms",
  "[2025-03-18T14:07:30.693+0000][0.098s][debug][gc,phases,ref  ]   Reconsider SoftReferences: 0.0ms",
  "[2025-03-18T14:07:30.693+0000][0.098s][debug][gc,phases,ref  ]     SoftRef: skipped",
  "[2025-03-18T14:07:30.693+0000][0.098s][debug][gc,phases,ref  ]   Notify Soft/WeakReferences: 0.0ms",
  "[2025-03-18T14:07:30.693+0000][0.098s][debug][gc,phases,ref  ]     SoftRef: 0.0ms",
  "[2025-03-18T14:07:30.693+0000][0.098s][debug][gc,phases,ref  ]     WeakRef: 0.0ms",
  "[2025-03-18T14:07:30.693+0000][0.098s][debug][gc,phases,ref  ]     FinalRef: 0.0ms",
  "[2025-03-18T14:07:30.693+0000][0.098s][debug][gc,phases,ref  ]     Total: 0.0ms",
  "[2025-03-18T14:07:30.693+0000][0.098s][debug][gc,phases,ref  ]   Notify and keep alive finalizable: 0.0ms",
  "[2025-03-18T14:07:30.693+0000][0.098s][debug][gc,phases,ref  ]     FinalRef: skipped",
  "[2025-03-18T14:07:30.693+0000][0.098s][debug][gc,phases,ref  ]   Notify PhantomReferences: 0.0ms",
  "[2025-03-18T14:07:30.693+0000][0.098s][debug][gc,phases,ref  ]     PhantomRef: 0.0ms",
  "[2025-03-18T14:07:30.693+0000][0.098s][debug][gc,phases,ref  ]  SoftReference:",
  "[2025-03-18T14:07:30.693+0000][0.098s][debug][gc,phases,ref  ]     Discovered: 0",
  "[2025-03-18T14:07:30.693+0000][0.098s][debug][gc,phases,ref  ]     Cleared: 0",
  "[2025-03-18T14:07:30.693+0000][0.098s][debug][gc,phases,ref  ]   WeakReference:",
  "[2025-03-18T14:07:30.693+0000][0.098s][debug][gc,phases,ref  ]     Discovered: 3",
  "[2025-03-18T14:07:30.693+0000][0.098s][debug][gc,phases,ref  ]     Cleared: 3",
  "[2025-03-18T14:07:30.693+0000][0.098s][debug][gc,phases,ref  ]   FinalReference:",
  "[2025-03-18T14:07:30.693+0000][0.098s][debug][gc,phases,ref  ]     Discovered: 0",
  "[2025-03-18T14:07:30.693+0000][0.098s][debug][gc,phases,ref  ]     Cleared: 0",
  "[2025-03-18T14:07:30.693+0000][0.098s][debug][gc,phases,ref  ]   PhantomReference:",
  "[2025-03-18T14:07:30.693+0000][0.098s][debug][gc,phases,ref  ]     Discovered: 35",
  "[2025-03-18T14:07:30.693+0000][0.098s][debug][gc,phases,ref  ]     Cleared: 35",
  "[2025-03-18T14:07:30.693+0000][0.098s][debug][gc,phases      ] Phase 1: Reference Processing 0.103ms",
  "[2025-03-18T14:07:30.693+0000][0.098s][debug][gc,phases,start] Phase 1: Weak Processing"
]

const files = Map();

const createFile = (fileId) => {
    const newFileLen = Math.floor(Math.random() * MAX_LEN);
    files.put(fileId, newFileLen);
    console.log("file created!");
}

const getStrings = (fileId, start, stop) => {
    if (!files.get(fileId)) return [];

    let res = [];
    for (let i = start; i != stop; i++) {
        res.push(STRINGS[i % STRINGS.length])
    }

    return res;
}

module.exports = [
    createFile,
    getStrings,
]
