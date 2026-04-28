-- Complete Database Schema for Satruc MMS

-- 1. Inventory Table
CREATE TABLE public.inventory (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    unit TEXT NOT NULL DEFAULT 'Units',
    min_stock INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Requests Table
CREATE TABLE public.requests (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    item_name TEXT NOT NULL,
    qty INT NOT NULL,
    requester_name TEXT,
    department TEXT,
    status TEXT NOT NULL DEFAULT 'Pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Notifications Table
CREATE TABLE public.notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    type TEXT NOT NULL,
    title TEXT NOT NULL,
    msg TEXT NOT NULL,
    color TEXT NOT NULL,
    bg TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Seed Inventory Data
INSERT INTO public.inventory (id, name, category, stock, unit, min_stock) VALUES
('ITM-001', 'Hydraulic Oil ISO 46', 'Lubricants', 12, 'Barrels', 5),
('ITM-002', 'M8 Stainless Bolts', 'Hardware', 50, 'Boxes', 60),
('ITM-003', 'Stretch Wrap 500mm', 'Packaging', 120, 'Rolls', 20),
('ITM-004', 'Safety Gloves', 'PPE', 400, 'Pairs', 100),
('ITM-005', 'Conveyor Belt Motor', 'Parts', 2, 'Units', 5) ON CONFLICT DO NOTHING;

-- Seed Request Data
INSERT INTO public.requests (item_name, qty, requester_name, department, status) VALUES
('Printer Ink Cartridges', 4, 'Admin', 'Management', 'Pending'),
('Hydraulic Oil ISO 46', 2, 'Maintenance Team', 'Maintenance', 'Pending'),
('M8 Stainless Bolts', 100, 'Line Worker Bob', 'Assembly Line 1', 'Approved'),
('Stretch Wrap 500mm', 20, 'Packager Sue', 'Packaging Dept', 'Fulfilled');

-- Seed Notification Data
INSERT INTO public.notifications (type, title, msg, color, bg) VALUES
('success', 'Request Approved', 'Your request REQ-011 for M8 Bolts was approved.', 'text-success', 'bg-success/10'),
('warning', 'Low Stock Alert', 'Conveyor Belt Motor is critically low (2 units left).', 'text-warning', 'bg-warning/10'),
('info', 'New Delivery Received', 'Delivery for Packaging Dept has been scanned.', 'text-primary', 'bg-primary/10');

-- Enable Row Level Security (RLS) on all tables
ALTER TABLE public.inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- Create Policies for full access during development
-- IMPORTANT: These policies allow anyone to read/write to the database. 
-- In a production environment, you should restrict these policies based on user roles.
CREATE POLICY "Allow full access for all users on inventory" ON public.inventory FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow full access for all users on requests" ON public.requests FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow full access for all users on notifications" ON public.notifications FOR ALL USING (true) WITH CHECK (true);
