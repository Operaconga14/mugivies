-- ============================================================================
-- MuGivies — Demo seed data
-- Shared demo password for every account: "password123"
-- ============================================================================

-- Wipe (idempotent reseed). Order respects FKs.
TRUNCATE notifications, messages, reactions, comments, posts,
         job_applications, jobs, gig_rsvps, gigs, follows, profiles, sessions, users
  RESTART IDENTITY CASCADE;

-- ----------------------------------------------------------------------------
-- Users
-- ----------------------------------------------------------------------------
INSERT INTO users (id, email, username, password_hash, name, profile_type, avatar_url) VALUES
  ('11111111-1111-1111-1111-111111111111', 'nova@mugivies.com',   'novawave',   '$2b$10$/NTxmgJaljJvrR6fDmtbZORe0mkFUln7KaZngzhK1uOxOWySDO0Gy', 'Nova Reyes',     'musician', '/seed/avatar-nova.png'),
  ('22222222-2222-2222-2222-222222222222', 'marcus@mugivies.com', 'marcusjazz', '$2b$10$/NTxmgJaljJvrR6fDmtbZORe0mkFUln7KaZngzhK1uOxOWySDO0Gy', 'Marcus Bell',    'musician', '/seed/avatar-marcus.png'),
  ('33333333-3333-3333-3333-333333333333', 'echo@mugivies.com',   'echoroom',   '$2b$10$/NTxmgJaljJvrR6fDmtbZORe0mkFUln7KaZngzhK1uOxOWySDO0Gy', 'The Echo Room',  'venue',    '/seed/avatar-venue.png'),
  ('44444444-4444-4444-4444-444444444444', 'priya@mugivies.com',  'priyalive',  '$2b$10$/NTxmgJaljJvrR6fDmtbZORe0mkFUln7KaZngzhK1uOxOWySDO0Gy', 'Priya Anand',    'promoter', NULL),
  ('55555555-5555-5555-5555-555555555555', 'leo@mugivies.com',    'leohears',   '$2b$10$/NTxmgJaljJvrR6fDmtbZORe0mkFUln7KaZngzhK1uOxOWySDO0Gy', 'Leo Fischer',    'fan',      NULL),
  ('66666666-6666-6666-6666-666666666666', 'hello@soundhouse.com','soundhouse', '$2b$10$/NTxmgJaljJvrR6fDmtbZORe0mkFUln7KaZngzhK1uOxOWySDO0Gy', 'SoundHouse Records', 'employer', NULL);

-- ----------------------------------------------------------------------------
-- Profiles
-- ----------------------------------------------------------------------------
INSERT INTO profiles (user_id, headline, bio, city, country, genres, instruments, banner_url, gallery) VALUES
  ('11111111-1111-1111-1111-111111111111', 'Electronic producer & DJ', 'Crafting late-night synth journeys. Open to collabs and remixes worldwide.', 'Berlin', 'Germany', ARRAY['electronic','house','techno'], ARRAY['synthesizer','drum machine'], '/seed/banner-nova.png', '[{"url":"/seed/post-studio.png","type":"image","caption":"Latest studio setup"}]'::jsonb),
  ('22222222-2222-2222-2222-222222222222', 'Jazz guitarist for hire', 'Session guitarist with 10+ years touring. Smooth jazz, funk, and soul.', 'New Orleans', 'USA', ARRAY['jazz','funk','soul'], ARRAY['guitar'], NULL, '[]'::jsonb),
  ('33333333-3333-3333-3333-333333333333', 'Intimate live music venue', '200-cap room in the heart of the city. Booking touring and local acts.', 'London', 'UK', ARRAY['indie','rock','jazz'], ARRAY[]::text[], NULL, '[]'::jsonb),
  ('44444444-4444-4444-4444-444444444444', 'Promoter & event curator', 'Building unforgettable nights across Europe and Asia.', 'Mumbai', 'India', ARRAY['electronic','pop'], ARRAY[]::text[], NULL, '[]'::jsonb),
  ('55555555-5555-5555-5555-555555555555', 'Music superfan', 'Always chasing the next great show.', 'Toronto', 'Canada', ARRAY['indie','electronic'], ARRAY[]::text[], NULL, '[]'::jsonb),
  ('66666666-6666-6666-6666-666666666666', 'Independent record label', 'Signing bold new voices in electronic and alternative music.', 'Los Angeles', 'USA', ARRAY['electronic','alternative'], ARRAY[]::text[], NULL, '[]'::jsonb);

-- ----------------------------------------------------------------------------
-- Follows
-- ----------------------------------------------------------------------------
INSERT INTO follows (follower_id, following_id) VALUES
  ('55555555-5555-5555-5555-555555555555', '11111111-1111-1111-1111-111111111111'),
  ('55555555-5555-5555-5555-555555555555', '22222222-2222-2222-2222-222222222222'),
  ('44444444-4444-4444-4444-444444444444', '11111111-1111-1111-1111-111111111111'),
  ('11111111-1111-1111-1111-111111111111', '22222222-2222-2222-2222-222222222222'),
  ('22222222-2222-2222-2222-222222222222', '33333333-3333-3333-3333-333333333333'),
  ('33333333-3333-3333-3333-333333333333', '44444444-4444-4444-4444-444444444444');

-- ----------------------------------------------------------------------------
-- Gigs
-- ----------------------------------------------------------------------------
INSERT INTO gigs (id, host_id, title, description, venue_name, city, country, genre, event_date, payment_min, payment_max, currency, capacity, image_url, status) VALUES
  ('a1111111-1111-1111-1111-111111111111', '33333333-3333-3333-3333-333333333333', 'Rooftop Synth Sessions', 'Looking for an electronic act to headline our summer rooftop series. DJs and live setups welcome.', 'The Echo Room Rooftop', 'London', 'UK', 'electronic', now() + interval '21 days', 400, 800, 'GBP', 200, '/seed/gig-rooftop.png', 'open'),
  ('a2222222-2222-2222-2222-222222222222', '44444444-4444-4444-4444-444444444444', 'Jazz & Funk Night', 'Seeking a guitarist and rhythm section for an upscale jazz evening.', 'Marine Drive Lounge', 'Mumbai', 'India', 'jazz', now() + interval '35 days', 300, 600, 'USD', 150, NULL, 'open'),
  ('a3333333-3333-3333-3333-333333333333', '33333333-3333-3333-3333-333333333333', 'Indie Showcase', 'Monthly indie showcase — three slots open for emerging bands.', 'The Echo Room', 'London', 'UK', 'indie', now() + interval '10 days', 150, 300, 'GBP', 200, NULL, 'open');

INSERT INTO gig_rsvps (gig_id, user_id, status) VALUES
  ('a1111111-1111-1111-1111-111111111111', '11111111-1111-1111-1111-111111111111', 'going'),
  ('a1111111-1111-1111-1111-111111111111', '55555555-5555-5555-5555-555555555555', 'interested'),
  ('a3333333-3333-3333-3333-333333333333', '55555555-5555-5555-5555-555555555555', 'going');

-- ----------------------------------------------------------------------------
-- Jobs
-- ----------------------------------------------------------------------------
INSERT INTO jobs (id, employer_id, title, company, description, location, remote, job_type, genre, salary_min, salary_max, currency, status) VALUES
  ('b1111111-1111-1111-1111-111111111111', '66666666-6666-6666-6666-666666666666', 'A&R Coordinator', 'SoundHouse Records', 'Scout and develop emerging electronic artists. Manage demo pipeline and artist relationships.', 'Los Angeles, CA', false, 'full_time', 'electronic', 55000, 75000, 'USD', 'open'),
  ('b2222222-2222-2222-2222-222222222222', '66666666-6666-6666-6666-666666666666', 'Mixing Engineer (Remote)', 'SoundHouse Records', 'Remote mixing engineer for our growing roster. Strong electronic and pop credits required.', 'Remote', true, 'contract', 'electronic', NULL, NULL, 'USD', 'open'),
  ('b3333333-3333-3333-3333-333333333333', '33333333-3333-3333-3333-333333333333', 'Sound Technician', 'The Echo Room', 'Part-time live sound technician for weekend shows. FOH and monitor experience needed.', 'London, UK', false, 'part_time', NULL, NULL, NULL, 'GBP', 'open');

INSERT INTO job_applications (job_id, applicant_id, cover_letter, status) VALUES
  ('b2222222-2222-2222-2222-222222222222', '11111111-1111-1111-1111-111111111111', 'I have mixed over 50 electronic releases and would love to join the SoundHouse roster.', 'reviewing'),
  ('b1111111-1111-1111-1111-111111111111', '22222222-2222-2222-2222-222222222222', 'Deep network in the live scene and a sharp ear for new talent.', 'submitted');

-- ----------------------------------------------------------------------------
-- Posts, comments, reactions
-- ----------------------------------------------------------------------------
INSERT INTO posts (id, author_id, content, media_url, media_type, created_at) VALUES
  ('c1111111-1111-1111-1111-111111111111', '11111111-1111-1111-1111-111111111111', 'New track finished at 3am. That late-night studio magic hits different. Drop coming next week.', '/seed/post-studio.png', 'image', now() - interval '2 hours'),
  ('c2222222-2222-2222-2222-222222222222', '22222222-2222-2222-2222-222222222222', 'Looking to connect with producers in the New Orleans area for some funk/jazz fusion sessions. Hit me up!', NULL, NULL, now() - interval '6 hours'),
  ('c3333333-3333-3333-3333-333333333333', '33333333-3333-3333-3333-333333333333', 'Our summer rooftop series is now booking. If you bring the energy, we bring the crowd. Apply via our gig listing.', NULL, NULL, now() - interval '1 day'),
  ('c4444444-4444-4444-4444-444444444444', '44444444-4444-4444-4444-444444444444', 'Just wrapped a sold-out show in Mumbai. The crowd was electric. On to the next city.', NULL, NULL, now() - interval '2 days');

INSERT INTO comments (post_id, author_id, content, created_at) VALUES
  ('c1111111-1111-1111-1111-111111111111', '55555555-5555-5555-5555-555555555555', 'Can not wait for this one!', now() - interval '1 hour'),
  ('c1111111-1111-1111-1111-111111111111', '22222222-2222-2222-2222-222222222222', 'That setup looks incredible.', now() - interval '30 minutes'),
  ('c2222222-2222-2222-2222-222222222222', '11111111-1111-1111-1111-111111111111', 'Would love to jam if you ever come through Berlin.', now() - interval '4 hours');

INSERT INTO reactions (post_id, user_id, type) VALUES
  ('c1111111-1111-1111-1111-111111111111', '55555555-5555-5555-5555-555555555555', 'fire'),
  ('c1111111-1111-1111-1111-111111111111', '22222222-2222-2222-2222-222222222222', 'love'),
  ('c1111111-1111-1111-1111-111111111111', '44444444-4444-4444-4444-444444444444', 'fire'),
  ('c3333333-3333-3333-3333-333333333333', '11111111-1111-1111-1111-111111111111', 'clap'),
  ('c4444444-4444-4444-4444-444444444444', '55555555-5555-5555-5555-555555555555', 'wow');

-- ----------------------------------------------------------------------------
-- Messages
-- ----------------------------------------------------------------------------
INSERT INTO messages (sender_id, recipient_id, content, read_at, created_at) VALUES
  ('33333333-3333-3333-3333-333333333333', '11111111-1111-1111-1111-111111111111', 'Hey Nova, loved your latest set. Any interest in our rooftop series?', now() - interval '3 hours', now() - interval '5 hours'),
  ('11111111-1111-1111-1111-111111111111', '33333333-3333-3333-3333-333333333333', 'Absolutely! Just RSVP''d to the gig. Let''s talk details.', NULL, now() - interval '2 hours'),
  ('22222222-2222-2222-2222-222222222222', '11111111-1111-1111-1111-111111111111', 'That Berlin jam offer still stand?', NULL, now() - interval '20 minutes');

-- ----------------------------------------------------------------------------
-- Notifications (for Nova, our primary demo login)
-- ----------------------------------------------------------------------------
INSERT INTO notifications (user_id, actor_id, type, entity_id, body, read_at, created_at) VALUES
  ('11111111-1111-1111-1111-111111111111', '55555555-5555-5555-5555-555555555555', 'reaction', 'c1111111-1111-1111-1111-111111111111', 'reacted to your post', NULL, now() - interval '1 hour'),
  ('11111111-1111-1111-1111-111111111111', '55555555-5555-5555-5555-555555555555', 'follow', NULL, 'started following you', NULL, now() - interval '90 minutes'),
  ('11111111-1111-1111-1111-111111111111', '22222222-2222-2222-2222-222222222222', 'comment', 'c1111111-1111-1111-1111-111111111111', 'commented on your post', now() - interval '20 minutes', now() - interval '30 minutes'),
  ('11111111-1111-1111-1111-111111111111', '33333333-3333-3333-3333-333333333333', 'message', '33333333-3333-3333-3333-333333333333', 'sent you a message', now(), now() - interval '5 hours');
