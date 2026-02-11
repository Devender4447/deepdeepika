-- Create database
CREATE DATABASE IF NOT EXISTS kuldeep_literary CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE kuldeep_literary;

-- Books table
CREATE TABLE IF NOT EXISTS books (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title_hi VARCHAR(255) NOT NULL,
  title_en VARCHAR(255) NOT NULL,
  description_hi TEXT NOT NULL,
  description_en TEXT NOT NULL,
  image_url VARCHAR(500),
  buy_link VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- News table
CREATE TABLE IF NOT EXISTS news (
  id INT AUTO_INCREMENT PRIMARY KEY,
  newspaper VARCHAR(255) NOT NULL,
  date VARCHAR(50) NOT NULL,
  title_hi VARCHAR(500) NOT NULL,
  title_en VARCHAR(500) NOT NULL,
  description_hi TEXT NOT NULL,
  description_en TEXT NOT NULL,
  image_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_date (date),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Honors table
CREATE TABLE IF NOT EXISTS honors (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title_hi VARCHAR(500) NOT NULL,
  title_en VARCHAR(500) NOT NULL,
  desc_hi TEXT NOT NULL,
  desc_en TEXT NOT NULL,
  long_desc_hi TEXT NOT NULL,
  long_desc_en TEXT NOT NULL,
  date VARCHAR(50) NOT NULL,
  image_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_date (date),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(100) NOT NULL UNIQUE,
  name_hi VARCHAR(255) NOT NULL,
  name_en VARCHAR(255) NOT NULL,
  description_hi TEXT NOT NULL,
  description_en TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_slug (slug)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Literary works table
CREATE TABLE IF NOT EXISTS literary_works (
  id INT AUTO_INCREMENT PRIMARY KEY,
  category VARCHAR(100) NOT NULL,
  title VARCHAR(500) NOT NULL,
  content TEXT NOT NULL,
  author VARCHAR(255) NOT NULL DEFAULT 'लेखक दीपदीपिका मोलावास',
  language ENUM('hi', 'en') NOT NULL DEFAULT 'hi',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_category (category),
  INDEX idx_language (language),
  INDEX idx_created_at (created_at),
  FOREIGN KEY (category) REFERENCES categories(slug) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert default categories
INSERT INTO categories (slug, name_hi, name_en, description_hi, description_en) VALUES
('shayari', 'शायरियाँ', 'Shayari', 'इश्क, जुदाई, रिश्तों की नर्मी, जन्मदिन, तन्हाई, दर्द अनगिनत एहसासों को समेटे - विभिन्न शायरियों का भावपूर्ण संग्रह।', 'A soulful collection of various Shayaris gathering countless feelings like love, separation, tenderness of relationships, birthdays, loneliness, pain.'),
('kavita', 'कविताएँ', 'Poems', 'दिल को छूने वाले जीवन, प्रेम, दर्द, उम्मीद और संवेदनाओं जैसे अनगिनत भावों को समेटे - कविताओं का विविध संग्रह।', 'A diverse collection of poems gathering countless emotions touching the heart like life, love, pain, hope and sensitivity.'),
('kahaniya', 'कहानियाँ', 'Stories', 'मन, रिश्तों, संघर्षों और जीवन की भावनात्मक परतों को सधे शब्दों में पिरोता यह कहानियों का गहन और प्रभावशाली संग्रह।', 'A deep and impressive collection of stories weaving the emotional layers of mind, relationships, struggles and life in precise words.'),
('vichar', 'अनमोल विचार', 'Precious Thoughts', 'जीवन, अनुभव और प्रेरणा से उपजे अनमोल विचारों का संक्षिप्त, प्रभावशाली और भावपूर्ण सारगर्भित संग्रह।', 'A concise, impressive and soulful substantial collection of precious thoughts born from life, experience and inspiration.'),
('muktak', 'मुक्तक', 'Muktak', 'जीवन की अनुभूतियों, संवेदनाओं और सत्य से सजे भावों को संक्षिप्त किन्तु गहन रूप में प्रस्तुत करता मुक्तक-संग्रह।', 'A Muktak collection presenting feelings adorned with life experiences, sensitivities and truth in a brief but deep form.'),
('geet', 'गीत', 'Songs', 'हरियाणवी-राजस्थानी रंगों से लेकर भक्ति, देशभक्ति और उत्सव भावों को समेटे यह गीतों का मनमोहक एवं हृदयस्पर्शी संग्रह।', 'A charming and heart-touching collection of songs covering everything from Haryanvi-Rajasthani colors to devotion, patriotism and festival emotions.')
ON DUPLICATE KEY UPDATE slug=slug;

-- Insert sample books data
INSERT INTO books (title_hi, title_en, description_hi, description_en, image_url) VALUES
('गुमनाम इश्क़', 'Gumnam Ishq', '"गुमनाम इश्क़" अनकही मोहब्बतों और सच्चे एहसासों की किताब है, जिसमें हमारी भी रचना शामिल हैं इश्क़ को महसूस करने वालों के दिल तक पहुँचने वाली रचनाएँ इसमें समाहित हैं', '"Gumnam Ishq" is a book of unspoken loves and true feelings, which also includes our composition. It contains compositions that reach the hearts of those who feel love.', '/image/book1.png'),
('सफरनामा अल्फ़ाज़ों का', 'Safarnama Alfazon Ka', 'सफ़रनामा अल्फ़ाज़ों का शब्दों के सफ़र, एहसासों की गहराई और ज़िंदगी के अनुभवों को बयां करती एक भावनात्मक किताब है, जो दिल से संवाद करती है और सोच को नया आयाम देती है', 'Safarnama Alfazon Ka is an emotional book that expresses the journey of words, depth of feelings and experiences of life, which communicates with the heart and gives a new dimension to thinking.', '/image/book2.png')
ON DUPLICATE KEY UPDATE id=id;

-- Insert sample honors data
INSERT INTO honors (title_hi, title_en, desc_hi, desc_en, long_desc_hi, long_desc_en, date, image_url) VALUES
('कवि सम्मेलन खैरथल में मिला सम्मान', 'Honored at Khairthal Poetry Conference', 'काव्य कॉर्नर फाउंडेशन (पंजी.) के तत्वावधान में आयोजित भव्य कवि सम्मेलन "एक शाम राष्ट्र के नाम" में लेखक दीपदीपिका मोलावास......', 'Author Deepdeepika Molawas was honored as a poet for her outstanding literary dedication and powerful poetic expression at the grand poetry conference ''Ek Shaam Rashtra Ke Naam''......', 'काव्य कॉर्नर फाउंडेशन (पंजी.) के तत्वावधान में आयोजित भव्य कवि सम्मेलन "एक शाम राष्ट्र के नाम" में लेखक दीपदीपिका मोलावास को उनकी उत्कृष्ट साहित्यिक साधना और सशक्त काव्य अभिव्यक्ति के लिए कवि के रूप में सम्मानित किया गया।', 'Author Deepdeepika Molawas was honored as a poet for her outstanding literary dedication and powerful poetic expression at the grand poetry conference "Ek Shaam Rashtra Ke Naam" organized under the aegis of Kavya Corner Foundation (Regd.).', '25 अप्रेल 2025', '/image/honorsimg1.png'),
('काव्य गौरव सम्मान', 'Kavya Gaurav Samman', 'हिंदी अकादमी द्वारा ''काव्य गौरव'' की उपाधि से नवाजा गया।', 'Awarded the title of ''Kavya Gaurav'' by the Hindi Academy.', 'हिंदी अकादमी द्वारा आयोजित वार्षिक पुरस्कार वितरण समारोह में, साहित्य के क्षेत्र में उनके विशिष्ट योगदान को देखते हुए उन्हें ''काव्य गौरव'' सम्मान से विभूषित किया गया।', 'At the annual award distribution ceremony organized by the Hindi Academy, she was honored with the ''Kavya Gaurav'' award in view of her distinguished contribution in the field of literature.', '15 अगस्त 2025', '/image/honorsimg2.png'),
('राठ रंग महोत्सव जाट बहरोड़ में मिला सम्मान', 'Honored at Rath Rang Mahotsav Jat Bahrod', 'साझा संचार फाउंडेशन एवं जाट बहरोड़ भारत के संयुक्त तत्वावधान में आयोजित "काठ नवे, राठ नवेना" — राठ रंग महोत्सव.....', 'Author and poet Deepdeepika Molawas was honored for her impressive literary presence and socially conscious compositions at the grand event ''Kaath Nave, Rath Navena'' — Rath Rang Mahotsav.....', 'साझा संचार फाउंडेशन एवं जाट बहरोड़ भारत के संयुक्त तत्वावधान में आयोजित "काठ नवे, राठ नवेना" — राठ रंग महोत्सव के भव्य आयोजन में लेखक एवं कवि दीपदीपिका मोलावास को उनकी प्रभावशाली साहित्यिक उपस्थिति और सामाजिक चेतना से जुड़ी रचनाओं के लिए सम्मानित किया गया।', 'Author and poet Deepdeepika Molawas was honored for her impressive literary presence and socially conscious compositions at the grand event "Kaath Nave, Rath Navena" — Rath Rang Mahotsav organized under the joint aegis of Sajha Sanchar Foundation and Jat Bahrod Bharat.', '06 दिसम्बर 2025', '/image/honorsimg3.png')
ON DUPLICATE KEY UPDATE id=id;
