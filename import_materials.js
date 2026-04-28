import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://qtzjdfaaaxmimwwdydxc.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF0empkZmFhYXhtaW13d2R5ZHhjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY4MDgyNjUsImV4cCI6MjA5MjM4NDI2NX0.7ba6BE3f0OI_hjCR7C_t3LX41EVgESL3o93qYnyqxEw';

const supabase = createClient(supabaseUrl, supabaseKey);

const rawData = `TOP ENCLOSURE ASSEMBLY
1	P.8001	Enclosure - Top	Harhal	Local	No's	1	5460	5460	0
2	E.0003	3x4 keypad with 3 LEDS	Xiamen Mingcai Electronics Technology Co.,Ltd.	Import	No's	1	5460	5460	0
4	A.5002	FMCD V4.8 NO 2G MPCBA	Paygo energy	Import	No's	1	5200	5105	95
5	E.0004	Backlit LCD	JHDLCM Electronics	Import	No's	1	5304	5304	0
6	E.0007	19AH Battery (ER34615) w/ wire+connector	Ramway	Import	No's	1	5130	5130	0
7	E.0008	19 AH Battery (ER34615+LIC0820) w/ wire+connector	Ramway	Import	No's	1	0	0	0
8	E.0005	NFC antenna 	MOLEX	Import	No's	1	0	0	0
9	E.0006	GSM Antenna - 6-BAND FLEX PCB W/CABLE	Taoglas 	Import	No's	1	0	0	0
10	N.0001	potting compound HARDPOT Black Resin 774HV - Hardener-289	AcroBond Adhesives 	Local	Kg's	0.002	1kg &0.250	1kg &0.250	0
BOTTOM ENCLOSURE SUB ASSEMBLY
11	A.1001	REG20 Assembly with provision for AFC	Kabsons	Local	No's	1	5500	5900	-400
12	P.9001	Enclosure - Bottom	Harhal	Local	No's	1	5460	5460	0
13	M.6001	AFC - Housing	Wintech	Local	No's	1	5310	5310	0
14	A.6002	AFC PCBA V1.3B	EIS	Local	No's	1	5310	5310	0
15	E.6001	AFC Wireharness	Greenconn Technology	Import	No's	1	5310	5310	0
16	S.0009	O-Ring -IDØ8.1XC/S Ø1.6 	AFC Elastomers 	Local	No's	1	5310	5310	0
17	S.0006	O-Ring - IDØ5.6XC/S Ø1.4	AFC Elastomers 	Local	No's	1	5880	5880	0
18	F.0006	M3 x 4mm Philips pan head PH2 screw	Shruthi fastners	Local	No's	2	10408	10408	0
19	F.0005	M3 x 10mm Philips pan head PH2 screw 	Shruthi fastners	Local	No's	2	10408	10408	0
20	F.0003	M4 x 10mm Philips pan head  PH2 Screws 	Shruthi fastners	Local	No's	1	10408	10408	0
Lock Mech. Assembly
21	P.3001	Lock Mech. - Housing Bottom 	Harhal	Local	No's	1	5460	5460	0
22	P.3002	Lock Mech. - Housing Top 	Harhal	Local	No's	1	5460	5460	0
23	P.3003	Lock Mech. - Lock Bar 	Harhal	Local	No's	1	5460	5000	460
24	P.3004	Lock Mech. - Motor Pinnion 	Harhal	Local	No's	1	5460	4800	660
25	E.3001	Lock Mech.- 5 wire harness [Connector+ Motor+ Switches]	EIS	Local	No's	1	5460	5460	0
26	E.0002	Lock Mech. - DC Lock Motor	EIS	Local	No's	1	5460	5460	0
27	K.0002	Lock Mech. - Limit Switch	EIS	Local	No's	1	5460	5460	0
28	E.3002	Lock Mech. - 5 wire harness w/connector	EIS	Local	No's	1	5460	5460	0
29	M.3001	Conical Compression Spring	Sriram industries	Local	No's	1	5460	5460	0
SHUT-OFF VALVE ASSEMBLY
30	A.2001	Shut-off valve(screw valve SY-FR-6186)	sanyang	Local	No's	1	5400	5400	0
31	P.4005	Retainer clip	Harhal	Local	No's	1	5460	5460	0
32	M.0015	SS Ball	 N Gandhi & co	Local	No's	1	5460	5460	0
33	S.0010	O-Ring - ID Ø11.5XC/S Ø 2mm	AFC Elastomers 	Local	No's	1	5460	5460	0
34	F.0001	M4x8mm Philips pan head  PH2 Screws	Shruthi fastners	Local	No's	2	10408	10408	0
Quick Connect Outlet Assembly
34	P.4001	Elbow Swivel Body	Harhal	Local	No's	1	5460	4500	960
35	P.4002	 Cap 	Harhal	Local	No's	1	5460	5460	0
36	P.4003	 Plunger	Harhal	Local	No's	1	5460	5460	0
37	P.4004	8mm Hose Barb fitting 	Harhal	Local	No's	1	19000	19000	0
38	S.0006	O-Ring - IDØ5.6XC/S Ø1.4	AFC Elastomers 	Local	No's	1	5880	5880	0
39	M.0017	Compression Spring 	Sriram industries	Local	No's	1	5460	5460	0
40	M.0018	 8mm Crimp Hose Clamp	         NESCO AUTO PRODUCTS	Local	No's	2	34000	34000	0
41	S.0007	O-Ring - IDØ10XC/S Ø1.5 	AFC Elastomers 	Local	No's	2	10660	10660	0
42	S.0008	O-Ring - IDØ10.8XC/S Ø2.6	AFC Elastomers 	Local	No's	1	5460	5460	0
43	F.0004	M2.9 x 9.5mm Philips pan head PH2  Self tapping screw	Shruthi fastners	Local	No's	1	10408	10408	0
44	Z.0013	Outlet elbow cover(paper)	Sujaya packages	Local	No's	1	5460	5460	0
Packing Lables and Stickers
45	Z.9001	Sticker - Serial/MFG/Spec(Back)	 MR.Labels	Local	No's	1	5460	5500	0
46	A.9004	Bat Lable	MR.Labels	Local	No's	2	5310	12000	0
47	Z.0010	Sticker - Gas On/Off(front)	Sai Balaji	Local	No's	1	5460	5460	0
48	Z.0009	Sticker - Electrostatic rick(side)	Sai Balaji	Local	No's	1	5460	5460	0
49	Z.0008	Tamper plug(Black circular sticker)	SRK Labels 	Local	No's	3	16300	20000	0
50	Z.0007	Clear polythene cover(9.5"X11.6")	SEGURO INDUSTRISES	Local	Kg's	0.01	5460	76	0
51	Z.0001	Child box	Aruna print  Packages	Local	No's	1	5210	5078	132
52	Z.0004	Mother Box	  Sujaya packages	Local	No's	1	440	440	0
53	Z.0011	Mother box Nylon strip	Annapurna sales company	Local	 Mtr	2.84			0
54	Z.0012	Packing Tape core size 3"		Local	Mtr				0
55	Z.0006	Pad	Sujaya packages	Local	No's	3	1320	1320	0
56	Z.0016	Box label 	         SRK Labels 	Local	No's	1.0833	5650	6000	0
57		Resin robbon RC 200 , Width x height -110mm x300meters	SRK Labels 	Local	Mtr	0.114			
58		Single side form tape(Battery assembly)		Local					
`;

async function importData() {
  const lines = rawData.split('\n');
  let currentCategory = 'General';
  const materials = [];

  for (let line of lines) {
    line = line.trim();
    if (!line) continue;

    const parts = line.split('\t');

    // Check if it's a category header
    if (parts.length < 5) {
      currentCategory = line;
      continue;
    }

    const slNo = parts[0];
    const id = parts[1] || `MAT-${slNo}`;
    const name = parts[2];
    const unit = parts[5];
    const receivedQtyRaw = parts[8];

    if (!name) continue;

    let stock = 0;
    if (receivedQtyRaw) {
      const match = receivedQtyRaw.match(/(\d+(\.\d+)?)/);
      if (match) {
        stock = parseFloat(match[1]);
      }
    }

    materials.push({
      id: id.trim(),
      name: name.trim(),
      category: currentCategory,
      stock: Math.floor(stock),
      unit: unit ? unit.replace(/"/g, '').trim() : 'No\'s',
      min_stock: 0
    });
  }

  console.log(`Parsed ${materials.length} materials. Inserting...`);

  const { data, error } = await supabase
    .from('inventory')
    .upsert(materials, { onConflict: 'id' });

  if (error) {
    console.error('Error inserting data:', error);
  } else {
    console.log('Successfully imported materials!');
  }
}

importData();
