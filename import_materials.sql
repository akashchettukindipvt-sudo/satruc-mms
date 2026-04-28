-- SQL to insert materials into the inventory table
-- You can run this in the Supabase SQL Editor

-- Ensure the table exists (if not already created)
CREATE TABLE IF NOT EXISTS public.inventory (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    unit TEXT NOT NULL DEFAULT 'Units',
    min_stock INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS and add policy if not present
ALTER TABLE public.inventory ENABLE ROW LEVEL SECURITY;
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies WHERE tablename = 'inventory' AND policyname = 'Allow full access for all users on inventory'
    ) THEN
        CREATE POLICY "Allow full access for all users on inventory" ON public.inventory FOR ALL USING (true) WITH CHECK (true);
    END IF;
END
$$;

-- Insert/Upsert materials
INSERT INTO public.inventory (id, name, category, stock, unit, min_stock) VALUES
('P.8001', 'Enclosure - Top', 'TOP ENCLOSURE ASSEMBLY', 5460, 'No''s', 0),
('E.0003', '3x4 keypad with 3 LEDS', 'TOP ENCLOSURE ASSEMBLY', 5460, 'No''s', 0),
('A.5002', 'FMCD V4.8 NO 2G MPCBA', 'TOP ENCLOSURE ASSEMBLY', 5105, 'No''s', 0),
('E.0004', 'Backlit LCD', 'TOP ENCLOSURE ASSEMBLY', 5304, 'No''s', 0),
('E.0007', '19AH Battery (ER34615) w/ wire+connector', 'TOP ENCLOSURE ASSEMBLY', 5130, 'No''s', 0),
('E.0008', '19 AH Battery (ER34615+LIC0820) w/ wire+connector', 'TOP ENCLOSURE ASSEMBLY', 0, 'No''s', 0),
('E.0005', 'NFC antenna', 'TOP ENCLOSURE ASSEMBLY', 0, 'No''s', 0),
('E.0006', 'GSM Antenna - 6-BAND FLEX PCB W/CABLE', 'TOP ENCLOSURE ASSEMBLY', 0, 'No''s', 0),
('N.0001', 'potting compound HARDPOT Black Resin 774HV - Hardener-289', 'TOP ENCLOSURE ASSEMBLY', 1, 'Kg''s', 0),
('A.1001', 'REG20 Assembly with provision for AFC', 'BOTTOM ENCLOSURE SUB ASSEMBLY', 5900, 'No''s', 0),
('P.9001', 'Enclosure - Bottom', 'BOTTOM ENCLOSURE SUB ASSEMBLY', 5460, 'No''s', 0),
('M.6001', 'AFC - Housing', 'BOTTOM ENCLOSURE SUB ASSEMBLY', 5310, 'No''s', 0),
('A.6002', 'AFC PCBA V1.3B', 'BOTTOM ENCLOSURE SUB ASSEMBLY', 5310, 'No''s', 0),
('E.6001', 'AFC Wireharness', 'BOTTOM ENCLOSURE SUB ASSEMBLY', 5310, 'No''s', 0),
('S.0009', 'O-Ring -IDØ8.1XC/S Ø1.6', 'BOTTOM ENCLOSURE SUB ASSEMBLY', 5310, 'No''s', 0),
('S.0006', 'O-Ring - IDØ5.6XC/S Ø1.4', 'BOTTOM ENCLOSURE SUB ASSEMBLY', 5880, 'No''s', 0),
('F.0006', 'M3 x 4mm Philips pan head PH2 screw', 'BOTTOM ENCLOSURE SUB ASSEMBLY', 10408, 'No''s', 0),
('F.0005', 'M3 x 10mm Philips pan head PH2 screw', 'BOTTOM ENCLOSURE SUB ASSEMBLY', 10408, 'No''s', 0),
('F.0003', 'M4 x 10mm Philips pan head PH2 Screws', 'BOTTOM ENCLOSURE SUB ASSEMBLY', 10408, 'No''s', 0),
('P.3001', 'Lock Mech. - Housing Bottom', 'Lock Mech. Assembly', 5460, 'No''s', 0),
('P.3002', 'Lock Mech. - Housing Top', 'Lock Mech. Assembly', 5460, 'No''s', 0),
('P.3003', 'Lock Mech. - Lock Bar', 'Lock Mech. Assembly', 5000, 'No''s', 0),
('P.3004', 'Lock Mech. - Motor Pinnion', 'Lock Mech. Assembly', 4800, 'No''s', 0),
('E.3001', 'Lock Mech.- 5 wire harness [Connector+ Motor+ Switches]', 'Lock Mech. Assembly', 5460, 'No''s', 0),
('E.0002', 'Lock Mech. - DC Lock Motor', 'Lock Mech. Assembly', 5460, 'No''s', 0),
('K.0002', 'Lock Mech. - Limit Switch', 'Lock Mech. Assembly', 5460, 'No''s', 0),
('E.3002', 'Lock Mech. - 5 wire harness w/connector', 'Lock Mech. Assembly', 5460, 'No''s', 0),
('M.3001', 'Conical Compression Spring', 'Lock Mech. Assembly', 5460, 'No''s', 0),
('A.2001', 'Shut-off valve(screw valve SY-FR-6186)', 'SHUT-OFF VALVE ASSEMBLY', 5400, 'No''s', 0),
('P.4005', 'Retainer clip', 'SHUT-OFF VALVE ASSEMBLY', 5460, 'No''s', 0),
('M.0015', 'SS Ball', 'SHUT-OFF VALVE ASSEMBLY', 5460, 'No''s', 0),
('S.0010', 'O-Ring - ID Ø11.5XC/S Ø 2mm', 'SHUT-OFF VALVE ASSEMBLY', 5460, 'No''s', 0),
('F.0001', 'M4x8mm Philips pan head PH2 Screws', 'SHUT-OFF VALVE ASSEMBLY', 10408, 'No''s', 0),
('P.4001', 'Elbow Swivel Body', 'Quick Connect Outlet Assembly', 4500, 'No''s', 0),
('P.4002', 'Cap', 'Quick Connect Outlet Assembly', 5460, 'No''s', 0),
('P.4003', 'Plunger', 'Quick Connect Outlet Assembly', 5460, 'No''s', 0),
('P.4004', '8mm Hose Barb fitting', 'Quick Connect Outlet Assembly', 19000, 'No''s', 0),
-- Note: S.0006 is a duplicate ID, handling it as a single entry or updated
-- ('S.0006', 'O-Ring - IDØ5.6XC/S Ø1.4', 'Quick Connect Outlet Assembly', 5880, 'No''s', 0),
('M.0017', 'Compression Spring', 'Quick Connect Outlet Assembly', 5460, 'No''s', 0),
('M.0018', '8mm Crimp Hose Clamp', 'Quick Connect Outlet Assembly', 34000, 'No''s', 0),
('S.0007', 'O-Ring - IDØ10XC/S Ø1.5', 'Quick Connect Outlet Assembly', 10660, 'No''s', 0),
('S.0008', 'O-Ring - IDØ10.8XC/S Ø2.6', 'Quick Connect Outlet Assembly', 5460, 'No''s', 0),
('F.0004', 'M2.9 x 9.5mm Philips pan head PH2 Self tapping screw', 'Quick Connect Outlet Assembly', 10408, 'No''s', 0),
('Z.0013', 'Outlet elbow cover(paper)', 'Quick Connect Outlet Assembly', 5460, 'No''s', 0),
('Z.9001', 'Sticker - Serial/MFG/Spec(Back)', 'Packing Lables and Stickers', 5500, 'No''s', 0),
('A.9004', 'Bat Lable', 'Packing Lables and Stickers', 12000, 'No''s', 0),
('Z.0010', 'Sticker - Gas On/Off(front)', 'Packing Lables and Stickers', 5460, 'No''s', 0),
('Z.0009', 'Sticker - Electrostatic rick(side)', 'Packing Lables and Stickers', 5460, 'No''s', 0),
('Z.0008', 'Tamper plug(Black circular sticker)', 'Packing Lables and Stickers', 20000, 'No''s', 0),
('Z.0007', 'Clear polythene cover(9.5"X11.6")', 'Packing Lables and Stickers', 76, 'Kg''s', 0),
('Z.0001', 'Child box', 'Packing Lables and Stickers', 5078, 'No''s', 0),
('Z.0004', 'Mother Box', 'Packing Lables and Stickers', 440, 'No''s', 0),
('Z.0011', 'Mother box Nylon strip', 'Packing Lables and Stickers', 0, 'Mtr', 0),
('Z.0012', 'Packing Tape core size 3"', 'Packing Lables and Stickers', 0, 'Mtr', 0),
('Z.0006', 'Pad', 'Packing Lables and Stickers', 1320, 'No''s', 0),
('Z.0016', 'Box label', 'Packing Lables and Stickers', 6000, 'No''s', 0),
('MAT-57', 'Resin robbon RC 200', 'Packing Lables and Stickers', 0, 'Mtr', 0),
('MAT-58', 'Single side form tape(Battery assembly)', 'Packing Lables and Stickers', 0, 'Units', 0)
ON CONFLICT (id) DO UPDATE SET 
    stock = EXCLUDED.stock,
    category = EXCLUDED.category,
    unit = EXCLUDED.unit;
