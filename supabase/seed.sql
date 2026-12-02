-- Sample cars so the site is not empty. Replace them from /admin.
insert into public.cars (slug, title, make, model, year, price, mileage, engine_cc, seats, fuel, transmission, color, location, type, description, featured) values
('2018-mazda-axela-hatchback', '2018 Mazda Axela Hatchback', 'Mazda', 'Axela', 2018, 1950000, 83000, 1500, 5, 'Petrol', 'Automatic', 'White', 'Nairobi', 'in_stock', 'Clean, well-kept compact hatchback with low running costs. Ready for viewing.', true),
('2019-caterpillar-314fcr', '2019 Caterpillar 314FCR CAT Machinery', 'Caterpillar', '314FCR', 2019, 11900000, null, null, 1, 'Diesel', 'Automatic', 'Yellow', 'Nairobi', 'foreign_used', 'Reliable excavator for construction and earth-moving projects.', false),
('2020-mercedes-benz-gle-350d', '2020 Mercedes-Benz GLE 350d', 'Mercedes-Benz', 'GLE 350d', 2020, 4900000, 45000, 2987, 5, 'Diesel', 'Automatic', 'Black', 'Nairobi', 'direct_import', 'Premium SUV with a refined diesel engine and a full-spec interior.', true),
('2019-toyota-land-cruiser-prado', '2019 Toyota Land Cruiser Prado', 'Toyota', 'Land Cruiser Prado', 2019, 7800000, 38000, 2755, 7, 'Diesel', 'Automatic', 'Black', 'Mombasa', 'direct_import', 'Seven-seat 4x4 built for Kenyan roads. Inspected before shipping.', true),
('2017-subaru-forester', '2017 Subaru Forester', 'Subaru', 'Forester', 2017, 2450000, 71000, 2000, 5, 'Petrol', 'CVT', 'Grey', 'Nairobi', 'in_stock', 'Symmetrical all-wheel drive, comfortable and practical.', false),
('2019-nissan-x-trail', '2019 Nissan X-Trail', 'Nissan', 'X-Trail', 2019, 3100000, 52000, 2000, 7, 'Petrol', 'CVT', 'Silver', 'Nairobi', 'foreign_used', 'Family SUV with a spacious cabin and good fuel economy.', false)
on conflict (slug) do nothing;
