/*
  --- SETUP INSTRUCTIONS FOR VS CODE ---
  1. Ensure you have a React project set up (Vite or Create React App).
  2. Install Tailwind CSS: https://tailwindcss.com/docs/installation
  3. Install the icon library:
     npm install lucide-react
  4. Copy this file into your 'src' folder (e.g., src/ComputerNetworksSimulator.jsx).
  5. Import it in your App.jsx/App.js:
     import ComputerNetworksSimulator from './ComputerNetworksSimulator';
*/

import React, { useState, useEffect } from 'react';
import { 
  Book, 
  Activity, 
  Server, 
  Network, 
  Layers, 
  ArrowRight, 
  CheckCircle, 
  AlertCircle,
  Play,
  RotateCcw,
  Smartphone,
  Menu,
  X,
  Shield,
  Globe,
  Cpu,
  Cloud
} from 'lucide-react';

// --- Constants & Data ---

const UNITS = [
  {
    id: 'unit1',
    title: 'Unit I: Introduction',
    icon: Network,
    topics: [
      { id: 'overview', title: 'Overview & Objectives' },
      { id: 'architecture', title: 'Network Architecture' },
      { id: 'models', title: 'OSI & TCP/IP Models' },
      { id: 'topologies', title: 'Network Topologies' },
      { id: 'transmission', title: 'Data Transmission' },
      { id: 'devices', title: 'Networking Devices' },
    ]
  },
  {
    id: 'unit2',
    title: 'Unit II: Data Link & Protocols',
    icon: Layers,
    topics: [
      { id: 'dll_fund', title: 'DLL Fundamentals' },
      { id: 'ethernet', title: 'Ethernet & MAC' },
      { id: 'ip_addressing', title: 'IP Addressing & Subnetting' },
      { id: 'arp', title: 'ARP Protocol' },
      { id: 'vlans', title: 'Virtual LANs' },
    ]
  },
  {
    id: 'unit3',
    title: 'Unit III: Network & Transport',
    icon: Activity,
    topics: [
      { id: 'routing', title: 'IP Routing' },
      { id: 'transport', title: 'TCP vs UDP' },
      { id: 'congestion', title: 'Congestion Control' },
      { id: 'security', title: 'Network Security' },
    ]
  },
  {
    id: 'unit4',
    title: 'Unit IV: App Layer & Emerging',
    icon: Globe,
    topics: [
      { id: 'protocols', title: 'Application Protocols' },
      { id: 'dns', title: 'DNS System' },
      { id: 'emerging', title: 'Emerging Tech (IoT, 5G)' },
    ]
  }
];

const CONTENT_DATA = {
  // --- Unit 1 ---
  overview: {
    title: "Overview of Computer Networks",
    content: `
      ### Definition
      A computer network is a system of two or more interconnected computing devices (computers, printers, servers) that communicate and share resources.
      
      ### Classification by Scale
      * **PAN (Personal Area Network):** Very short range (Bluetooth).
      * **LAN (Local Area Network):** Room, building, or campus (Ethernet, Wi-Fi).
      * **MAN (Metropolitan Area Network):** City-wide (Cable TV network).
      * **WAN (Wide Area Network):** Global (The Internet).
    `,
    simulationType: "networkScales"
  },
  architecture: {
    title: "Network Architecture",
    content: `
      ### Types
      1. **Peer-to-Peer (P2P):** No central server. All nodes are equal (peers). Good for small homes. Hard to back up/secure.
      2. **Client/Server:** Central powerful server provides resources to clients. Scalable, secure, but single point of failure.
      3. **Hybrid:** Combines both.
    `,
    simulationType: "architectureDemo"
  },
  models: {
    title: "OSI & TCP/IP Models",
    content: `
      ### OSI Model (7 Layers)
      1. **Physical:** Bits, cables, voltage.
      2. **Data Link:** Frames, MAC addressing, switching.
      3. **Network:** Packets, IP addressing, routing.
      4. **Transport:** Segments, TCP/UDP, reliability.
      5. **Session:** Dialog control.
      6. **Presentation:** Encryption, compression, format.
      7. **Application:** User interface (HTTP, SMTP).
    `,
    simulationType: "osiStack"
  },
  topologies: {
    title: "Network Topologies",
    content: `
      ### Physical Layouts
      * **Bus:** Single backbone cable. Cheap, but single break kills network.
      * **Star:** All nodes connect to central hub/switch. Robust, expensive cable.
      * **Ring:** Token passing circle. No collisions, but slow and fragile.
      * **Mesh:** Point-to-point. Highest reliability, most expensive.
    `,
    simulationType: "topologyBuilder"
  },
  transmission: {
    title: "Data Transmission",
    content: `
      ### Signals
      * **Analog:** Continuous wave (Sound).
      * **Digital:** Discrete 0s and 1s (Computers).

      ### Modes
      * **Simplex:** One way only (Keyboard -> CPU).
      * **Half-Duplex:** Both ways, but one at a time (Walkie-Talkie).
      * **Full-Duplex:** Both ways simultaneously (Telephone).
    `,
    simulationType: "transmissionModes"
  },
  devices: {
    title: "Networking Devices",
    content: `
      * **Hub (Layer 1):** Broadcasts to ALL ports. Dumb device.
      * **Switch (Layer 2):** Intelligent. Uses MAC table to send only to destination.
      * **Router (Layer 3):** Routes between different networks using IP.
    `,
    simulationType: "hubVsSwitch"
  },

  // --- Unit 2 ---
  dll_fund: {
    title: "Data Link Layer Fundamentals",
    content: `
      ### Functions
      * **Framing:** Encapsulating packets into frames.
      * **Error Control:** Detection (CRC) and Correction.
      * **Flow Control:** Preventing fast sender from swamping slow receiver.
    `,
    simulationType: "framing"
  },
  ethernet: {
    title: "Ethernet & MAC",
    content: `
      ### Ethernet Frame
      Preamble | Dest MAC | Src MAC | Type | Data | CRC
      
      ### MAC Address
      48-bit unique hardware address (e.g., 00:1A:2B:3C:4D:5E).
      First 24 bits: OUI (Vendor). Last 24 bits: NIC specific.
    `,
    simulationType: "macVisualizer"
  },
  ip_addressing: {
    title: "IP Addressing & Subnetting",
    content: `
      ### IPv4
      32-bit address (e.g., 192.168.1.1).
      
      ### Subnetting
      Borrowing host bits to create sub-networks.
      **CIDR:** Classless Inter-Domain Routing (e.g., /24).
    `,
    simulationType: "subnetCalc"
  },
  arp: {
    title: "Address Resolution Protocol (ARP)",
    content: `
      ### Purpose
      Maps a known IP address (Layer 3) to an unknown MAC address (Layer 2).
      
      ### Operation
      1. **Request:** Broadcast "Who has 192.168.1.5?"
      2. **Reply:** Unicast "I am 192.168.1.5, my MAC is AA:BB..."
    `,
    simulationType: "arpFlow"
  },
  vlans: {
    title: "Virtual LANs (VLANs)",
    content: `
      ### Concept
      Logical grouping of devices regardless of physical location.
      
      ### Tagging
      802.1Q standard adds a tag to the Ethernet frame to identify VLAN ID.
    `,
    simulationType: "vlanDemo"
  },

  // --- Unit 3 ---
  routing: {
    title: "IP Routing",
    content: `
      ### Routing
      The process of selecting paths for traffic in a network.
      
      ### Types
      * **Static:** Manually configured.
      * **Dynamic:** Routers exchange info (RIP, OSPF) to find the best path automatically.
    `,
    simulationType: "routingGraph"
  },
  transport: {
    title: "Transport Layer: TCP vs UDP",
    content: `
      ### TCP (Transmission Control Protocol)
      * Connection-oriented, Reliable, Ordered.
      * 3-Way Handshake (SYN, SYN-ACK, ACK).

      ### UDP (User Datagram Protocol)
      * Connectionless, Unreliable, Fast.
    `,
    simulationType: "tcpHandshake"
  },
  congestion: {
    title: "Congestion Control",
    content: `
      ### Mechanism
      When network is overloaded, packets drop. TCP slows down.
      
      ### Phases
      1. **Slow Start:** Exponential growth.
      2. **Congestion Avoidance:** Linear growth.
      3. **Detection:** Packet loss triggers window reduction.
    `,
    simulationType: "congestionChart"
  },
  security: {
    title: "Network Security Fundamentals",
    content: `
      ### Mechanisms
      * **Firewall:** Packet filtering based on rules.
      * **Encryption:** Scrambling data to prevent eavesdropping.
      * **VPN:** Secure tunnel.
    `,
    simulationType: "firewallSim"
  },

  // --- Unit 4 ---
  protocols: {
    title: "Application Layer Protocols",
    content: `
      ### HTTP Request/Response
      Client sends GET/POST, Server responds with Status + Data.
      
      ### Status Codes
      200 OK, 404 Not Found, 500 Server Error.
    `,
    simulationType: "httpFlow"
  },
  dns: {
    title: "Domain Name System (DNS)",
    content: `
      ### Resolution Process
      1. Client asks Resolver.
      2. Resolver asks Root (.)
      3. Root points to TLD (.com)
      4. TLD points to Authoritative (google.com)
      5. IP returned.
    `,
    simulationType: "dnsLookup"
  },
  emerging: {
    title: "Emerging Technologies",
    content: `
      ### IoT (Internet of Things)
      Mesh of interconnected smart devices sending data to cloud.
      
      ### 5G
      High bandwidth, low latency connecting millions of devices.
    `,
    simulationType: "iotMesh"
  }
};

// --- SIMULATION COMPONENTS ---

// 1. Network Scales
const NetworkScales = () => {
  const [scale, setScale] = useState(0);
  const scales = [
    { name: "PAN", desc: "Bluetooth Headset <-> Phone", distance: "1-10 meters" },
    { name: "LAN", desc: "Computers in an Office", distance: "10m - 1km" },
    { name: "MAN", desc: "City Cable Network", distance: "1km - 100km" },
    { name: "WAN", desc: "The Internet", distance: "Global" }
  ];

  return (
    <div className="flex flex-col items-center w-full">
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {scales.map((s, i) => (
          <button 
            key={i} 
            onClick={() => setScale(i)} 
            className={`px-4 py-2 rounded transition-all text-sm sm:text-base ${scale === i ? 'bg-indigo-600 text-white scale-105 shadow-lg' : 'bg-gray-200 text-gray-700'}`}
          >
            {s.name}
          </button>
        ))}
      </div>
      
      <div className="relative w-48 h-48 sm:w-64 sm:h-64 bg-gray-50 rounded-full border-4 border-dashed border-indigo-200 flex items-center justify-center overflow-hidden transition-all duration-500">
        <div 
          className="bg-indigo-100 rounded-full flex items-center justify-center transition-all duration-500"
          style={{ width: `${(scale + 1) * 25}%`, height: `${(scale + 1) * 25}%` }}
        >
          <Globe size={(scale + 1) * 12} className="text-indigo-600" />
        </div>
      </div>
      
      <div className="mt-6 text-center">
        <h3 className="text-xl font-bold">{scales[scale].name}</h3>
        <p className="text-gray-600">{scales[scale].desc}</p>
        <p className="text-sm font-mono text-indigo-500 mt-1">{scales[scale].distance}</p>
      </div>
    </div>
  );
};

// 2. Topology Builder
const TopologyBuilder = () => {
  const [type, setType] = useState('star');

  return (
    <div className="flex flex-col items-center w-full">
      <div className="flex flex-wrap justify-center gap-2 mb-4">
        {['bus', 'star', 'ring', 'mesh'].map(t => (
          <button 
            key={t}
            onClick={() => setType(t)}
            className={`px-3 py-1 capitalize rounded ${type === t ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="w-full max-w-full overflow-x-auto flex justify-center">
        <div className="relative w-80 h-64 bg-white border rounded shadow-inner flex-shrink-0">
          {type === 'star' && (
            <>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-blue-500 rounded flex items-center justify-center text-white text-xs">Hub</div>
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-gray-300 rounded-full"></div>
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-gray-300 rounded-full"></div>
              <div className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-gray-300 rounded-full"></div>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-gray-300 rounded-full"></div>
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <line x1="160" y1="128" x2="160" y2="28" stroke="gray" strokeWidth="2" />
                <line x1="160" y1="128" x2="160" y2="228" stroke="gray" strokeWidth="2" />
                <line x1="160" y1="128" x2="24" y2="128" stroke="gray" strokeWidth="2" />
                <line x1="160" y1="128" x2="296" y2="128" stroke="gray" strokeWidth="2" />
              </svg>
            </>
          )}
          {type === 'bus' && (
            <>
              <div className="absolute top-1/2 left-0 right-0 h-2 bg-blue-800"></div>
              <div className="absolute top-1/4 left-10 w-8 h-8 bg-gray-300 rounded-full"></div>
              <div className="absolute top-1/4 left-40 w-8 h-8 bg-gray-300 rounded-full"></div>
              <div className="absolute bottom-1/4 left-24 w-8 h-8 bg-gray-300 rounded-full"></div>
              <div className="absolute bottom-1/4 left-60 w-8 h-8 bg-gray-300 rounded-full"></div>
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <line x1="56" y1="76" x2="56" y2="128" stroke="gray" strokeWidth="2" />
                <line x1="176" y1="76" x2="176" y2="128" stroke="gray" strokeWidth="2" />
                <line x1="112" y1="180" x2="112" y2="128" stroke="gray" strokeWidth="2" />
                <line x1="256" y1="180" x2="256" y2="128" stroke="gray" strokeWidth="2" />
              </svg>
            </>
          )}
          {type === 'ring' && (
            <>
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-gray-300 rounded-full"></div>
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-gray-300 rounded-full"></div>
              <div className="absolute top-1/2 left-4 -translate-y-1/2 w-8 h-8 bg-gray-300 rounded-full"></div>
              <div className="absolute top-1/2 right-4 -translate-y-1/2 w-8 h-8 bg-gray-300 rounded-full"></div>
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <circle cx="160" cy="128" r="90" fill="none" stroke="blue" strokeWidth="2" strokeDasharray="5" className="animate-spin-slow" />
              </svg>
            </>
          )}
          {type === 'mesh' && (
            <div className="w-full h-full p-4 relative">
               <div className="absolute top-4 left-4 w-8 h-8 bg-gray-300 rounded-full z-10"></div>
               <div className="absolute top-4 right-4 w-8 h-8 bg-gray-300 rounded-full z-10"></div>
               <div className="absolute bottom-4 left-4 w-8 h-8 bg-gray-300 rounded-full z-10"></div>
               <div className="absolute bottom-4 right-4 w-8 h-8 bg-gray-300 rounded-full z-10"></div>
               <svg className="absolute inset-0 w-full h-full pointer-events-none">
                 <line x1="32" y1="32" x2="288" y2="32" stroke="green" strokeWidth="1" />
                 <line x1="32" y1="32" x2="32" y2="224" stroke="green" strokeWidth="1" />
                 <line x1="32" y1="32" x2="288" y2="224" stroke="green" strokeWidth="1" />
                 <line x1="288" y1="32" x2="288" y2="224" stroke="green" strokeWidth="1" />
                 <line x1="288" y1="32" x2="32" y2="224" stroke="green" strokeWidth="1" />
                 <line x1="32" y1="224" x2="288" y2="224" stroke="green" strokeWidth="1" />
               </svg>
            </div>
          )}
        </div>
      </div>
      <p className="mt-2 text-sm text-gray-500 text-center">
        {type === 'bus' && "Single backbone. Cheap but fragile."}
        {type === 'star' && "Central hub. Robust but hub dependent."}
        {type === 'ring' && "Token passing. Sequential."}
        {type === 'mesh' && "Full redundancy. Most expensive."}
      </p>
    </div>
  );
};

// 3. Transmission Modes
const TransmissionModes = () => {
  const [mode, setMode] = useState('simplex');

  return (
    <div className="flex flex-col items-center w-full">
      <div className="flex flex-wrap justify-center gap-2 mb-6">
        <button onClick={() => setMode('simplex')} className={`px-3 py-1 rounded ${mode === 'simplex' ? 'bg-purple-600 text-white' : 'bg-gray-200'}`}>Simplex</button>
        <button onClick={() => setMode('half')} className={`px-3 py-1 rounded ${mode === 'half' ? 'bg-purple-600 text-white' : 'bg-gray-200'}`}>Half-Duplex</button>
        <button onClick={() => setMode('full')} className={`px-3 py-1 rounded ${mode === 'full' ? 'bg-purple-600 text-white' : 'bg-gray-200'}`}>Full-Duplex</button>
      </div>

      <div className="flex justify-between items-center w-full max-w-sm px-2 sm:px-8">
        <div className="flex flex-col items-center">
          <Smartphone size={32} />
          <span className="text-xs">Device A</span>
        </div>

        <div className="flex-1 mx-2 sm:mx-4 h-12 flex flex-col items-center justify-center relative">
          {mode === 'simplex' && (
            <div className="w-full h-1 bg-gray-300 relative">
               <div className="absolute right-0 -top-1.5 w-3 h-3 border-t-2 border-r-2 border-gray-600 rotate-45"></div>
               <div className="absolute top-2 w-full text-center text-xs text-gray-500">One Way Only</div>
            </div>
          )}
          {mode === 'half' && (
            <div className="w-full h-1 bg-gray-300 relative">
               <div className="absolute right-0 -top-1.5 w-3 h-3 border-t-2 border-r-2 border-gray-600 rotate-45 animate-pulse"></div>
               <div className="absolute left-0 -top-1.5 w-3 h-3 border-b-2 border-l-2 border-gray-600 rotate-45 animate-pulse opacity-50"></div>
               <div className="absolute top-2 w-full text-center text-xs text-gray-500">One at a time</div>
            </div>
          )}
          {mode === 'full' && (
            <div className="w-full flex flex-col gap-2">
              <div className="w-full h-0.5 bg-green-500 relative">
                <div className="absolute right-0 -top-1 w-2 h-2 border-t-2 border-r-2 border-green-500 rotate-45"></div>
              </div>
              <div className="w-full h-0.5 bg-green-500 relative">
                 <div className="absolute left-0 -top-1 w-2 h-2 border-b-2 border-l-2 border-green-500 rotate-45"></div>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col items-center">
          <Smartphone size={32} />
          <span className="text-xs">Device B</span>
        </div>
      </div>
    </div>
  );
};

// 4. Architecture Demo
const ArchitectureDemo = () => {
  const [mode, setMode] = useState('p2p');
  return (
    <div className="flex flex-col items-center p-4 w-full">
      <div className="flex flex-wrap justify-center gap-4 mb-6">
        <button onClick={() => setMode('p2p')} className={`px-4 py-2 rounded ${mode === 'p2p' ? 'bg-blue-600 text-white' : 'bg-white shadow'}`}>Peer-to-Peer</button>
        <button onClick={() => setMode('client-server')} className={`px-4 py-2 rounded ${mode === 'client-server' ? 'bg-blue-600 text-white' : 'bg-white shadow'}`}>Client-Server</button>
      </div>

      <div className="w-full max-w-full overflow-x-auto flex justify-center">
        <div className="relative w-80 h-64 border-2 border-dashed border-gray-300 rounded-lg bg-white flex items-center justify-center flex-shrink-0">
          {mode === 'p2p' ? (
            <div className="relative w-full h-full">
              <div className="absolute top-4 left-4 p-2 bg-green-100 rounded border border-green-500 text-xs">Peer A</div>
              <div className="absolute top-4 right-4 p-2 bg-green-100 rounded border border-green-500 text-xs">Peer B</div>
              <div className="absolute bottom-4 left-4 p-2 bg-green-100 rounded border border-green-500 text-xs">Peer C</div>
              <div className="absolute bottom-4 right-4 p-2 bg-green-100 rounded border border-green-500 text-xs">Peer D</div>
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <line x1="60" y1="40" x2="260" y2="40" stroke="gray" strokeWidth="2" strokeDasharray="4" />
                <line x1="60" y1="40" x2="60" y2="220" stroke="gray" strokeWidth="2" strokeDasharray="4" />
                <line x1="260" y1="40" x2="260" y2="220" stroke="gray" strokeWidth="2" strokeDasharray="4" />
                <line x1="60" y1="220" x2="260" y2="220" stroke="gray" strokeWidth="2" strokeDasharray="4" />
                <line x1="60" y1="40" x2="260" y2="220" stroke="gray" strokeWidth="2" strokeDasharray="4" />
              </svg>
            </div>
          ) : (
            <div className="relative w-full h-full">
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 p-4 bg-blue-600 text-white rounded-full shadow-lg z-10">Server</div>
              <div className="absolute top-4 left-4 p-2 bg-gray-100 rounded border border-gray-400 text-xs">Client</div>
              <div className="absolute top-4 right-4 p-2 bg-gray-100 rounded border border-gray-400 text-xs">Client</div>
              <div className="absolute bottom-4 left-4 p-2 bg-gray-100 rounded border border-gray-400 text-xs">Client</div>
              <div className="absolute bottom-4 right-4 p-2 bg-gray-100 rounded border border-gray-400 text-xs">Client</div>
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  <line x1="60" y1="40" x2="160" y2="128" stroke="blue" strokeWidth="2" />
                  <line x1="260" y1="40" x2="160" y2="128" stroke="blue" strokeWidth="2" />
                  <line x1="60" y1="220" x2="160" y2="128" stroke="blue" strokeWidth="2" />
                  <line x1="260" y1="220" x2="160" y2="128" stroke="blue" strokeWidth="2" />
              </svg>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// 5. OSI Stack
const OSIStack = () => {
  const layers = [
    { name: 'Application', num: 7, desc: 'User Interface, HTTP, Email' },
    { name: 'Presentation', num: 6, desc: 'Encryption, Compression' },
    { name: 'Session', num: 5, desc: 'Session mgmt, Dialog control' },
    { name: 'Transport', num: 4, desc: 'TCP/UDP, Port numbers' },
    { name: 'Network', num: 3, desc: 'IP, Routing, Packets' },
    { name: 'Data Link', num: 2, desc: 'MAC, Frames, Switches' },
    { name: 'Physical', num: 1, desc: 'Bits, Cables, Voltage' },
  ];
  const [active, setActive] = useState(null);

  return (
    <div className="flex flex-col md:flex-row gap-4 w-full">
      <div className="flex flex-col space-y-1 w-full md:w-1/2">
        {layers.map((l) => (
          <div 
            key={l.num}
            onMouseEnter={() => setActive(l)}
            className={`p-3 border rounded cursor-pointer transition-colors text-sm sm:text-base ${active?.num === l.num ? 'bg-indigo-600 text-white' : 'bg-white hover:bg-indigo-50'}`}
          >
            <div className="flex justify-between items-center">
              <span className="font-bold">Layer {l.num}</span>
              <span>{l.name}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="w-full md:w-1/2 p-4 bg-gray-100 rounded flex items-center justify-center text-center">
        {active ? (
          <div>
            <h3 className="text-xl font-bold text-indigo-700">{active.name} Layer</h3>
            <p className="mt-2 text-gray-700 text-sm sm:text-base">{active.desc}</p>
            <div className="mt-4 text-sm font-mono bg-gray-200 p-2 rounded">
              PDU: {active.num === 1 ? 'Bit' : active.num === 2 ? 'Frame' : active.num === 3 ? 'Packet' : active.num === 4 ? 'Segment' : 'Data'}
            </div>
          </div>
        ) : (
          <p className="text-gray-500">Hover over a layer to see details.</p>
        )}
      </div>
    </div>
  );
};

// 6. Hub vs Switch
const HubVsSwitch = () => {
  const [device, setDevice] = useState('hub');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (sending) {
      const timer = setTimeout(() => setSending(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [sending]);

  return (
    <div className="flex flex-col items-center w-full">
      <div className="flex flex-wrap justify-center gap-4 mb-4">
        <button onClick={() => setDevice('hub')} className={`px-3 py-1 rounded ${device === 'hub' ? 'bg-red-500 text-white' : 'bg-gray-200'}`}>Hub (Layer 1)</button>
        <button onClick={() => setDevice('switch')} className={`px-3 py-1 rounded ${device === 'switch' ? 'bg-green-500 text-white' : 'bg-gray-200'}`}>Switch (Layer 2)</button>
      </div>

      <div className="w-full max-w-full overflow-x-auto flex justify-center">
        <div className="relative w-80 h-64 bg-gray-50 rounded border flex items-center justify-center flex-shrink-0">
          <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded flex items-center justify-center text-white font-bold z-10 ${device === 'hub' ? 'bg-red-500' : 'bg-green-500'}`}>
            {device === 'hub' ? 'HUB' : 'SW'}
          </div>
          <div className="absolute top-4 left-4 w-10 h-10 bg-blue-200 rounded-full flex items-center justify-center text-xs">A</div>
          <div className="absolute top-4 right-4 w-10 h-10 bg-blue-200 rounded-full flex items-center justify-center text-xs">B</div>
          <div className="absolute bottom-4 left-4 w-10 h-10 bg-blue-200 rounded-full flex items-center justify-center text-xs">C</div>
          <div className="absolute bottom-4 right-4 w-10 h-10 bg-blue-200 rounded-full flex items-center justify-center text-xs">D</div>

          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <line x1="40" y1="40" x2="160" y2="128" stroke="gray" strokeWidth="2" />
            <line x1="280" y1="40" x2="160" y2="128" stroke="gray" strokeWidth="2" />
            <line x1="40" y1="216" x2="160" y2="128" stroke="gray" strokeWidth="2" />
            <line x1="280" y1="216" x2="160" y2="128" stroke="gray" strokeWidth="2" />

            {sending && (
              <>
                <circle cx="100" cy="84" r="4" fill="blue" className="animate-ping" />
                {device === 'hub' ? (
                  <>
                    <circle cx="220" cy="84" r="4" fill="red" className="animate-pulse" /> 
                    <circle cx="100" cy="172" r="4" fill="red" className="animate-pulse" />
                    <circle cx="220" cy="172" r="4" fill="red" className="animate-pulse" />
                  </>
                ) : (
                  <circle cx="220" cy="172" r="4" fill="green" className="animate-bounce" />
                )}
              </>
            )}
          </svg>
        </div>
      </div>

      <button disabled={sending} onClick={() => setSending(true)} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700 disabled:opacity-50">
        Send Data (A to D)
      </button>
      <p className="mt-2 text-sm text-gray-600 text-center">
        {device === 'hub' ? 'Hub broadcasts to EVERYONE. B and C receive data unnecessarily.' : 'Switch sends ONLY to D. Secure and efficient.'}
      </p>
    </div>
  );
};

// 7. Framing
const FramingSim = () => {
  const [data, setData] = useState("Hello");
  const [isFramed, setIsFramed] = useState(false);

  return (
    <div className="flex flex-col items-center w-full">
      <div className="mb-4 flex flex-col sm:flex-row items-center gap-2">
        <label className="block text-sm font-bold">Data to Send:</label>
        <input 
          value={data} 
          onChange={(e) => {setData(e.target.value); setIsFramed(false);}}
          className="border p-1 rounded w-48"
        />
        <button 
          onClick={() => setIsFramed(true)} 
          className="bg-indigo-600 text-white px-3 py-1 rounded"
        >
          Encapsulate
        </button>
      </div>

      <div className="flex flex-wrap justify-center items-center gap-2 min-h-[5rem]">
        {isFramed ? (
          <>
            <div className="px-4 py-2 bg-gray-800 text-white rounded border-gray-600 flex flex-col items-center">
              <span className="text-xs block text-gray-400">Header</span>
              MAC/Ctrl
            </div>
            <div className="px-6 py-2 bg-blue-100 border border-blue-500 text-blue-800 font-mono flex flex-col items-center">
              <span className="text-xs block text-blue-400">Payload</span>
              {data}
            </div>
            <div className="px-4 py-2 bg-gray-800 text-white rounded border-gray-600 flex flex-col items-center">
               <span className="text-xs block text-gray-400">Trailer</span>
               CRC
            </div>
          </>
        ) : (
          <div className="px-4 py-2 bg-gray-100 border border-dashed border-gray-400 text-gray-500">
            Raw Data: {data}
          </div>
        )}
      </div>
      {isFramed && <p className="mt-4 text-green-600 text-sm flex items-center gap-1"><CheckCircle size={16}/> Ready for Physical Layer</p>}
    </div>
  );
};

// 8. MAC Visualizer
const MacVisualizer = () => {
  return (
    <div className="flex flex-col items-center w-full">
      <div className="text-xl sm:text-2xl font-mono font-bold mb-6 tracking-widest text-gray-800 text-center break-all">
        <span className="text-red-600">00:1A:2B</span>:<span className="text-blue-600">3C:4D:5E</span>
      </div>
      
      <div className="flex flex-col sm:flex-row gap-4 w-full">
        <div className="flex-1 p-4 bg-red-50 border border-red-200 rounded text-center">
          <h4 className="font-bold text-red-700 mb-2">OUI (24 bits)</h4>
          <p className="text-sm text-red-600">Organizationally Unique Identifier</p>
          <p className="text-xs text-gray-500 mt-2">Identifies the Vendor (e.g., Cisco, Apple)</p>
        </div>
        
        <div className="flex-1 p-4 bg-blue-50 border border-blue-200 rounded text-center">
           <h4 className="font-bold text-blue-700 mb-2">NIC Specific (24 bits)</h4>
           <p className="text-sm text-blue-600">Network Interface Controller</p>
           <p className="text-xs text-gray-500 mt-2">Unique serial number for the card</p>
        </div>
      </div>
      <p className="mt-6 text-sm text-gray-500 text-center">Total 48 bits. Burned into hardware. Cannot be changed logically.</p>
    </div>
  );
};

// 9. Subnet Calculator
const SubnetCalculator = () => {
  const [ip, setIp] = useState('192.168.1.50');
  const [cidr, setCidr] = useState(24);
  const [result, setResult] = useState(null);

  const calculate = () => {
    try {
      const ipParts = ip.split('.').map(Number);
      if (ipParts.length !== 4 || ipParts.some(p => isNaN(p) || p < 0 || p > 255)) throw new Error("Invalid IP");
      const maskBinary = '1'.repeat(cidr) + '0'.repeat(32 - cidr);
      const maskParts = [];
      for(let i=0; i<32; i+=8) maskParts.push(parseInt(maskBinary.substr(i,8), 2));
      const netParts = ipParts.map((part, i) => part & maskParts[i]);
      const invMaskParts = maskParts.map(p => 255 - p);
      const broadcastParts = netParts.map((p, i) => p | invMaskParts[i]);
      const hosts = Math.pow(2, 32 - cidr) - 2;
      setResult({
        network: netParts.join('.'),
        mask: maskParts.join('.'),
        broadcast: broadcastParts.join('.'),
        hosts: hosts > 0 ? hosts : 0
      });
    } catch (e) {
      setResult(null);
    }
  };

  return (
    <div className="p-4 bg-white border rounded shadow-sm w-full max-w-sm mx-auto">
      <div className="mb-2">
        <label className="block text-sm font-bold">IP Address</label>
        <input value={ip} onChange={(e) => setIp(e.target.value)} className="w-full border p-1 rounded" />
      </div>
      <div className="mb-2">
        <label className="block text-sm font-bold">CIDR (/{cidr})</label>
        <input type="range" min="8" max="30" value={cidr} onChange={(e) => setCidr(Number(e.target.value))} className="w-full" />
      </div>
      <button onClick={calculate} className="w-full bg-indigo-600 text-white py-1 rounded">Calculate</button>

      {result && (
        <div className="mt-4 text-sm bg-gray-50 p-2 rounded">
          <p><strong>Subnet Mask:</strong> {result.mask}</p>
          <p><strong>Network ID:</strong> {result.network}</p>
          <p><strong>Broadcast ID:</strong> {result.broadcast}</p>
          <p><strong>Usable Hosts:</strong> {result.hosts}</p>
        </div>
      )}
    </div>
  );
};

// 10. ARP Flow
const ArpFlow = () => {
  const [step, setStep] = useState(0);

  return (
    <div className="flex flex-col items-center w-full">
      <div className="w-full overflow-x-auto flex justify-center">
        <div className="flex justify-between w-full min-w-[300px] px-8 mb-8 relative">
          {/* Nodes */}
          <div className="text-center z-10">
            <div className="w-12 h-12 bg-blue-500 text-white rounded-full flex items-center justify-center mb-2 mx-auto">A</div>
            <span className="text-xs block">10.0.0.1</span>
            <span className="text-xs block text-gray-500">MAC: AA</span>
          </div>
          <div className="text-center z-10">
            <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center mb-2 mx-auto">B</div>
            <span className="text-xs block">10.0.0.2</span>
            <span className="text-xs block text-gray-500">MAC: BB</span>
          </div>
          <div className="text-center z-10">
            <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center mb-2 mx-auto">C</div>
            <span className="text-xs block">10.0.0.3</span>
            <span className="text-xs block text-gray-500">MAC: CC</span>
          </div>

          {/* Wire */}
          <div className="absolute top-6 left-12 right-12 h-1 bg-gray-300 -z-0"></div>

          {/* Animation */}
          {step === 1 && (
             <>
               <div className="absolute top-0 left-12 bg-yellow-300 px-2 text-xs rounded animate-ping whitespace-nowrap">Who is 10.0.0.3?</div>
               <div className="absolute top-8 w-full text-center text-red-500 font-bold text-xs sm:text-base">BROADCAST</div>
             </>
          )}
          {step === 2 && (
            <>
              <div className="absolute top-0 right-12 bg-green-300 px-2 text-xs rounded animate-bounce whitespace-nowrap">I am 10.0.0.3!</div>
               <div className="absolute top-8 w-full text-center text-green-600 font-bold text-xs sm:text-base">UNICAST REPLY</div>
            </>
          )}
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-2">
        <button onClick={() => setStep(0)} className="px-3 py-1 bg-gray-200 rounded">Reset</button>
        <button onClick={() => setStep(1)} className="px-3 py-1 bg-blue-600 text-white rounded">1. ARP Request</button>
        <button onClick={() => setStep(2)} className="px-3 py-1 bg-green-600 text-white rounded">2. ARP Reply</button>
      </div>
    </div>
  );
};

// 11. VLAN Demo
const VlanDemo = () => {
  const [activePort, setActivePort] = useState(null);

  return (
    <div className="flex flex-col items-center w-full">
      {/* Switch Face */}
      <div className="bg-gray-800 p-4 rounded-lg flex flex-wrap justify-center gap-4 mb-8 shadow-lg max-w-xs sm:max-w-none">
        {[1, 2, 3, 4].map(port => (
          <div 
            key={port} 
            className={`w-12 h-16 border-2 flex flex-col items-center justify-between p-1 rounded bg-gray-700 cursor-pointer 
              ${port <= 2 ? 'border-red-500' : 'border-blue-500'}
              ${activePort === port ? 'bg-gray-600' : ''}
            `}
            onClick={() => setActivePort(port)}
          >
            <div className={`w-3 h-3 rounded-full ${activePort === port ? 'bg-green-400 animate-pulse' : 'bg-black'}`}></div>
            <span className="text-white text-xs">{port}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap justify-center gap-8 w-full">
        <div className="text-center">
           <div className="inline-block w-4 h-4 bg-red-500 rounded-full mb-1"></div>
           <p className="font-bold">VLAN 10 (HR)</p>
           <p className="text-xs text-gray-500">Ports 1, 2</p>
        </div>
        <div className="text-center">
           <div className="inline-block w-4 h-4 bg-blue-500 rounded-full mb-1"></div>
           <p className="font-bold">VLAN 20 (IT)</p>
           <p className="text-xs text-gray-500">Ports 3, 4</p>
        </div>
      </div>

      <div className="mt-6 p-4 bg-gray-100 rounded w-full text-center">
        {activePort ? (
          <p>
            Sending data from Port {activePort}... Can reach: 
            <strong className={activePort <= 2 ? 'text-red-600' : 'text-blue-600'}>
              {activePort === 1 ? ' Port 2' : activePort === 2 ? ' Port 1' : activePort === 3 ? ' Port 4' : ' Port 3'}
            </strong> only.
          </p>
        ) : (
          <p className="text-gray-500">Click a port to simulate traffic.</p>
        )}
      </div>
    </div>
  );
};

// 12. Routing Graph
const RoutingGraph = () => {
  const [path, setPath] = useState([]);
  
  const findPath = () => {
    setPath(['A', 'C', 'D']);
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-64 h-64 flex-shrink-0">
        {/* Edges */}
        <svg className="absolute inset-0 w-full h-full">
           <line x1="32" y1="32" x2="224" y2="32" stroke={path.includes('A') && path.includes('B') ? "green" : "gray"} strokeWidth="2" /> {/* A-B */}
           <line x1="32" y1="32" x2="32" y2="224" stroke={path.includes('A') && path.includes('C') ? "green" : "gray"} strokeWidth="4" /> {/* A-C (Fast) */}
           <line x1="32" y1="224" x2="224" y2="224" stroke={path.includes('C') && path.includes('D') ? "green" : "gray"} strokeWidth="4" /> {/* C-D (Fast) */}
           <line x1="224" y1="32" x2="224" y2="224" stroke="gray" strokeWidth="2" /> {/* B-D */}
           <text x="128" y="25" fill="gray" fontSize="10">Cost: 10</text>
           <text x="10" y="128" fill="green" fontSize="10" fontWeight="bold">Cost: 1</text>
           <text x="128" y="240" fill="green" fontSize="10" fontWeight="bold">Cost: 1</text>
        </svg>

        {/* Nodes */}
        <div className="absolute top-0 left-0 w-16 h-16 flex items-center justify-center bg-white border-2 border-gray-400 rounded-full z-10">A (Src)</div>
        <div className="absolute top-0 right-0 w-16 h-16 flex items-center justify-center bg-white border-2 border-gray-400 rounded-full z-10">B</div>
        <div className="absolute bottom-0 left-0 w-16 h-16 flex items-center justify-center bg-white border-2 border-gray-400 rounded-full z-10">C</div>
        <div className="absolute bottom-0 right-0 w-16 h-16 flex items-center justify-center bg-white border-2 border-gray-400 rounded-full z-10">D (Dst)</div>
      </div>
      
      <button onClick={findPath} className="mt-8 px-4 py-2 bg-green-600 text-white rounded">
        Find Best Path (OSPF Cost)
      </button>
      {path.length > 0 && <p className="mt-2 text-green-600 font-bold">Path: A → C → D (Total Cost: 2)</p>}
    </div>
  );
};

// 13. TCP Handshake
const TCPHandshake = () => {
  const [step, setStep] = useState(0);

  const steps = [
    { label: "Idle", cStatus: "CLOSED", sStatus: "LISTEN" },
    { label: "Client sends SYN", cStatus: "SYN-SENT", sStatus: "LISTEN", packet: "SYN" },
    { label: "Server receives SYN", cStatus: "SYN-SENT", sStatus: "SYN-RCVD" },
    { label: "Server sends SYN-ACK", cStatus: "SYN-SENT", sStatus: "SYN-RCVD", packet: "SYN-ACK" },
    { label: "Client receives SYN-ACK", cStatus: "ESTABLISHED", sStatus: "SYN-RCVD" },
    { label: "Client sends ACK", cStatus: "ESTABLISHED", sStatus: "SYN-RCVD", packet: "ACK" },
    { label: "Server receives ACK", cStatus: "ESTABLISHED", sStatus: "ESTABLISHED" }
  ];

  const nextStep = () => {
    if (step < steps.length - 1) setStep(step + 1);
  };
  
  const reset = () => setStep(0);

  return (
    <div className="p-4 flex flex-col items-center w-full">
      <div className="w-full overflow-x-auto flex justify-center">
        <div className="flex justify-between w-full min-w-[300px] max-w-md mb-8 relative">
          <div className="flex flex-col items-center z-10">
            <Smartphone size={32} className="text-blue-500" />
            <span className="font-bold">Client</span>
            <span className={`text-xs px-2 py-1 rounded ${steps[step].cStatus === 'ESTABLISHED' ? 'bg-green-100 text-green-700' : 'bg-gray-200'}`}>{steps[step].cStatus}</span>
          </div>
          
          {/* Wire */}
          <div className="absolute top-4 left-10 right-10 h-0.5 bg-gray-300 -z-0"></div>

          {/* Packet Animation */}
          {steps[step].packet && (
            <div 
              className={`absolute top-0 px-2 py-1 bg-yellow-300 text-xs font-bold rounded shadow transition-all duration-1000 ${
                steps[step].packet === 'SYN' || steps[step].packet === 'ACK' ? 'left-1/2 -translate-x-full' : 'right-1/2 translate-x-full'
              }`}
              style={{
                 left: (steps[step].packet === 'SYN' || steps[step].packet === 'ACK') ? '70%' : '30%',
                 transition: 'left 1s ease-in-out'
              }}
            >
              {steps[step].packet}
            </div>
          )}

          <div className="flex flex-col items-center z-10">
            <Server size={32} className="text-purple-500" />
            <span className="font-bold">Server</span>
            <span className={`text-xs px-2 py-1 rounded ${steps[step].sStatus === 'ESTABLISHED' ? 'bg-green-100 text-green-700' : 'bg-gray-200'}`}>{steps[step].sStatus}</span>
          </div>
        </div>
      </div>

      <div className="bg-gray-800 text-white p-2 rounded mb-4 w-full text-center text-sm font-mono">
        {step + 1}. {steps[step].label}
      </div>

      <div className="flex gap-2">
        <button onClick={reset} className="px-3 py-1 bg-gray-500 text-white rounded"><RotateCcw size={16}/></button>
        <button onClick={nextStep} disabled={step === steps.length - 1} className="px-4 py-1 bg-blue-600 text-white rounded disabled:opacity-50">
          {step === steps.length - 1 ? "Connected" : "Next Step"} <ArrowRight className="inline" size={16}/>
        </button>
      </div>
    </div>
  );
};

// 14. Congestion Chart
const CongestionChart = () => {
  const [phase, setPhase] = useState(0);
  
  // Simple bar chart heights representing Window Size
  const heights = [
    [10], // Start
    [10, 20], // Slow Start 1
    [10, 20, 40], // Slow Start 2
    [10, 20, 40, 50], // Avoidance
    [10, 20, 40, 50, 25] // Packet Loss (Cut in half)
  ];

  return (
    <div className="flex flex-col items-center w-full">
      <div className="h-48 w-full border-b-2 border-l-2 border-gray-400 flex items-end gap-2 p-2 mb-4 overflow-x-auto">
        {heights[phase].map((h, i) => (
          <div 
            key={i} 
            className="w-8 flex-shrink-0 bg-blue-500 transition-all duration-300"
            style={{ height: `${h * 2}px` }}
          ></div>
        ))}
      </div>
      
      <p className="font-bold mb-4 text-center">
        Phase: {phase < 3 ? 'Slow Start (Exp)' : phase === 3 ? 'Congestion Avoidance (Linear)' : 'Fast Recovery'}
      </p>

      <button onClick={() => setPhase((p) => (p + 1) % 5)} className="px-4 py-2 bg-indigo-600 text-white rounded">
        Next RTT
      </button>
    </div>
  );
};

// 15. Firewall Sim
const FirewallSim = () => {
  const [packet, setPacket] = useState(null);
  const [status, setStatus] = useState(null);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    let timer;
    if (processing) {
      timer = setTimeout(() => {
        setStatus(packet === 80 ? 'allowed' : 'blocked');
        setProcessing(false);
      }, 1000);
    }
    return () => clearTimeout(timer);
  }, [processing, packet]);

  const testPacket = (port) => {
    setPacket(port);
    setStatus(null);
    setProcessing(true);
  };

  return (
    <div className="flex flex-col items-center w-full">
      <div className="mb-6 p-4 border rounded bg-gray-50 w-full max-w-md">
        <h4 className="font-bold flex items-center gap-2 mb-2"><Shield className="text-green-600"/> Firewall Rules</h4>
        <ul className="text-sm font-mono">
           <li className="text-green-600">ALLOW Port 80 (HTTP)</li>
           <li className="text-red-600">DENY Port 23 (Telnet)</li>
           <li className="text-red-600">DENY Port 21 (FTP)</li>
        </ul>
      </div>

      <div className="flex flex-wrap justify-center gap-4">
        <button disabled={processing} onClick={() => testPacket(80)} className="px-4 py-2 bg-blue-100 rounded hover:bg-blue-200 disabled:opacity-50">Send HTTP (80)</button>
        <button disabled={processing} onClick={() => testPacket(23)} className="px-4 py-2 bg-red-100 rounded hover:bg-red-200 disabled:opacity-50">Send Telnet (23)</button>
      </div>

      <div className="mt-8 relative w-64 h-20 flex items-center justify-center border-t-4 border-black">
         <div className="absolute -top-10 text-gray-500 text-xs">FIREWALL WALL</div>
         
         {packet && (
           <div 
             className={`w-8 h-8 rounded bg-gray-800 text-white flex items-center justify-center text-xs absolute transition-all duration-1000 ${status ? 'top-20' : '-top-12'}`}
             style={{ opacity: status === 'blocked' ? 0 : 1, transform: status === 'blocked' ? 'scale(1.5)' : 'scale(1)' }}
           >
             {packet}
           </div>
         )}
         
         {status === 'allowed' && <div className="absolute top-24 text-green-600 font-bold whitespace-nowrap"><CheckCircle className="inline"/> Packet Allowed</div>}
         {status === 'blocked' && <div className="absolute top-0 text-red-600 font-bold animate-ping whitespace-nowrap"><X className="inline"/> BLOCKED</div>}
      </div>
    </div>
  );
};

// 16. HTTP Flow
const HttpFlow = () => {
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(false);

  useEffect(() => {
    let timer;
    if (loading) {
      timer = setTimeout(() => {
        setLoading(false);
        setResponse(true);
      }, 2000);
    }
    return () => clearTimeout(timer);
  }, [loading]);

  const sendRequest = () => {
    setLoading(true);
    setResponse(false);
  };

  return (
    <div className="flex flex-col items-center p-4 w-full">
       <div className="w-full overflow-x-auto flex justify-center">
         <div className="flex justify-between w-full min-w-[300px] max-w-lg mb-8">
           <div className="flex flex-col items-center">
              <Globe size={40} className="text-blue-500 mb-2"/>
              <span className="font-bold">Browser</span>
           </div>
           <div className="flex-1 px-4 flex flex-col justify-center relative">
              {loading && (
                <div className="absolute top-0 w-full flex justify-center">
                   <div className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded animate-pulse">GET /index.html</div>
                </div>
              )}
              {response && (
                 <div className="absolute bottom-0 w-full flex justify-center">
                    <div className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded animate-bounce">200 OK (HTML)</div>
                 </div>
              )}
              <div className="h-0.5 bg-gray-300 w-full"></div>
           </div>
           <div className="flex flex-col items-center">
              <Server size={40} className="text-purple-500 mb-2"/>
              <span className="font-bold">Web Server</span>
           </div>
         </div>
       </div>
       <button onClick={sendRequest} disabled={loading} className="px-6 py-2 bg-indigo-600 text-white rounded disabled:opacity-50">
         {loading ? 'Requesting...' : 'Go to Website'}
       </button>
    </div>
  );
};

// 17. DNS Lookup
const DnsLookup = () => {
  const [step, setStep] = useState(0);

  const next = () => setStep(s => (s < 4 ? s + 1 : 0));

  return (
    <div className="flex flex-col items-center w-full">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 text-center text-xs w-full max-w-2xl">
        <div className={`p-2 border rounded ${step === 0 ? 'bg-blue-100' : ''}`}>Client</div>
        <div className={`p-2 border rounded ${step === 1 ? 'bg-yellow-100' : ''}`}>Resolver</div>
        <div className={`p-2 border rounded ${step === 2 ? 'bg-red-100' : ''}`}>Root (.)</div>
        <div className="sm:col-start-2 p-2 border rounded bg-gray-50">Local ISP</div>
        <div className={`p-2 border rounded ${step === 3 ? 'bg-orange-100' : ''}`}>TLD (.com)</div>
        <div className={`sm:col-start-2 sm:col-end-4 p-2 border rounded ${step === 4 ? 'bg-green-100' : ''}`}>Authoritative (google.com)</div>
      </div>

      <div className="h-12 text-center font-bold text-indigo-700">
        {step === 0 && "Client asks: Where is google.com?"}
        {step === 1 && "Resolver asks Root: Where is .com?"}
        {step === 2 && "Root says: Ask the TLD server."}
        {step === 3 && "TLD says: Ask Google's Name Server."}
        {step === 4 && "Google Server says: It is 142.250.x.x!"}
      </div>

      <button onClick={next} className="mt-4 px-4 py-2 bg-gray-800 text-white rounded">
        {step === 4 ? 'Reset' : 'Next Hop'}
      </button>
    </div>
  );
};

// 18. IoT Mesh
const IotMesh = () => {
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-64 h-64 border rounded-full bg-gray-900 flex items-center justify-center overflow-hidden flex-shrink-0">
        <div className="absolute w-full h-full animate-pulse opacity-20 bg-blue-900 rounded-full"></div>
        <Cloud className="text-white z-20" size={48} />
        
        {/* Orbiting Devices */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
          <div 
            key={i}
            className="absolute w-4 h-4 bg-green-400 rounded-full shadow-[0_0_10px_rgba(74,222,128,0.8)]"
            style={{
              transform: `rotate(${deg}deg) translateX(100px) rotate(-${deg}deg)`,
            }}
          ></div>
        ))}

        {/* Connection Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30">
           <circle cx="128" cy="128" r="100" stroke="white" strokeDasharray="4" fill="none" className="animate-spin-slow"/>
        </svg>
      </div>
      <p className="mt-4 text-sm text-gray-500">Massive connectivity. Low latency. Centralized Cloud.</p>
    </div>
  );
};


// --- MAIN APP COMPONENT ---

export default function ComputerNetworksSimulator() {
  const [currentUnit, setCurrentUnit] = useState(UNITS[0]);
  const [currentTopic, setCurrentTopic] = useState(UNITS[0].topics[0]);
  const [tab, setTab] = useState('textbook'); // 'textbook' or 'simulator'
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderSimulation = (type) => {
    switch(type) {
      case 'networkScales': return <NetworkScales />;
      case 'architectureDemo': return <ArchitectureDemo />;
      case 'osiStack': return <OSIStack />;
      case 'topologyBuilder': return <TopologyBuilder />;
      case 'transmissionModes': return <TransmissionModes />;
      case 'hubVsSwitch': return <HubVsSwitch />;
      case 'framing': return <FramingSim />;
      case 'macVisualizer': return <MacVisualizer />;
      case 'subnetCalc': return <SubnetCalculator />;
      case 'arpFlow': return <ArpFlow />;
      case 'vlanDemo': return <VlanDemo />;
      case 'routingGraph': return <RoutingGraph />;
      case 'tcpHandshake': return <TCPHandshake />;
      case 'congestionChart': return <CongestionChart />;
      case 'firewallSim': return <FirewallSim />;
      case 'httpFlow': return <HttpFlow />;
      case 'dnsLookup': return <DnsLookup />;
      case 'iotMesh': return <IotMesh />;
      default: return <div className="text-gray-500">Select a topic to view simulation</div>;
    }
  };

  const currentContent = CONTENT_DATA[currentTopic.id];

  return (
    <div className="flex h-screen bg-gray-100 font-sans text-gray-800 overflow-hidden">
      {/* Inject custom styles for non-standard animations 
         so user doesn't need to modify tailwind.config.js 
      */}
      <style>{`
        .animate-spin-slow {
          animation: spin 3s linear infinite;
        }
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
      
      {/* Sidebar - Mobile Toggle */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0`}>
        <div className="p-4 bg-indigo-700 text-white flex justify-between items-center">
          <h1 className="font-bold text-lg flex items-center gap-2"><Cpu /> NetSim Pro</h1>
          <button className="md:hidden" onClick={() => setSidebarOpen(false)}><X size={20}/></button>
        </div>
        
        <div className="overflow-y-auto h-full pb-20">
          {UNITS.map((unit) => (
            <div key={unit.id} className="border-b border-gray-100">
              <button 
                onClick={() => setCurrentUnit(unit)}
                className={`w-full px-4 py-3 text-left font-semibold flex items-center justify-between ${currentUnit.id === unit.id ? 'bg-indigo-50 text-indigo-700' : 'hover:bg-gray-50'}`}
              >
                <span className="flex items-center gap-2"><unit.icon size={16}/> {unit.title}</span>
              </button>
              
              {currentUnit.id === unit.id && (
                <div className="bg-gray-50">
                  {unit.topics.map((topic) => (
                    <button
                      key={topic.id}
                      onClick={() => {
                        setCurrentTopic(topic);
                        if(window.innerWidth < 768) setSidebarOpen(false);
                      }}
                      className={`w-full pl-10 pr-4 py-2 text-sm text-left ${currentTopic.id === topic.id ? 'bg-white text-indigo-600 border-l-4 border-indigo-600' : 'text-gray-600 hover:text-indigo-600'}`}
                    >
                      {topic.title}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full overflow-hidden w-full">
        {/* Header */}
        <header className="bg-white shadow-sm px-4 sm:px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-4 z-10">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button className="md:hidden p-1 bg-gray-100 rounded" onClick={() => setSidebarOpen(true)}><Menu size={20}/></button>
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 truncate">{currentTopic.title}</h2>
          </div>
          
          {/* Mode Switcher */}
          <div className="flex bg-gray-100 p-1 rounded-lg w-full sm:w-auto">
            <button 
              onClick={() => setTab('textbook')}
              className={`flex-1 sm:flex-none px-4 py-1.5 rounded-md text-sm font-medium transition-all ${tab === 'textbook' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <span className="flex items-center justify-center gap-2"><Book size={16}/> Textbook</span>
            </button>
            <button 
              onClick={() => setTab('simulator')}
              className={`flex-1 sm:flex-none px-4 py-1.5 rounded-md text-sm font-medium transition-all ${tab === 'simulator' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <span className="flex items-center justify-center gap-2"><Play size={16}/> Simulator</span>
            </button>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-50">
          <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden min-h-[500px]">
            
            {tab === 'textbook' && (
              <div className="p-4 sm:p-8">
                 <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 border-b pb-4">{currentContent?.title}</h1>
                 <div className="prose prose-indigo max-w-none text-gray-700 space-y-4 whitespace-pre-line">
                   {currentContent?.content.split('\n').map((line, i) => {
                     if (line.trim().startsWith('###')) return <h3 key={i} className="text-xl font-bold text-indigo-800 mt-6 mb-2">{line.replace('###', '')}</h3>;
                     if (line.trim().startsWith('*')) return <li key={i} className="ml-4 list-disc">{line.replace('*', '')}</li>;
                     if (line.trim().startsWith('1.')) return <li key={i} className="ml-4 list-decimal">{line.replace(/^\d+\./, '')}</li>;
                     return <p key={i}>{line}</p>;
                   })}
                 </div>
                 
                 <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start gap-3">
                   <AlertCircle className="text-yellow-600 flex-shrink-0 mt-1" />
                   <div>
                     <h4 className="font-bold text-yellow-800">Exam Tip</h4>
                     <p className="text-sm text-yellow-700">Make sure to memorize the definitions and differences highlighted in this section. Usually carries 5-10 marks.</p>
                   </div>
                 </div>
              </div>
            )}

            {tab === 'simulator' && (
              <div className="flex flex-col h-full">
                <div className="p-4 sm:p-6 bg-indigo-50 border-b border-indigo-100">
                  <h3 className="text-lg font-semibold text-indigo-900">Interactive Lab</h3>
                  <p className="text-sm text-indigo-700">Experiment with the concept below to see how it works in real-time.</p>
                </div>
                <div className="flex-1 p-4 sm:p-8 flex items-center justify-center bg-white min-h-[400px] w-full max-w-full overflow-x-hidden">
                  <div className="w-full max-w-full flex justify-center">
                    {currentContent ? renderSimulation(currentContent.simulationType) : <p>No simulation available for this topic.</p>}
                  </div>
                </div>
              </div>
            )}

          </div>
        </main>
      </div>
    </div>
  );
}