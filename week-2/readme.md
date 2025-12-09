KUIS PILIHAN GANDA(LATIHAN) - Hari Ke-8

Relasi antara "Penulis" dan "Buku" (Satu penulis bisa menulis banyak buku) adalah...
a. One-to-One
b. One-to-Many
c. Many-to-Many
d. Many-to-One

answer: b. One-to-Many 

Apa fungsi FOREIGN KEY?
a. Kunci utama tabel
b. Menghubungkan satu tabel ke tabel lain
c. Mengunci tabel agar tidak bisa diedit
d. Menghapus data otomatis

answer: b. Menghubungkan satu tabel ke tabel lain 

Jika kita ingin mengambil data dari dua tabel yang saling berhubungan, kita menggunakan perintah...
a. MERGE
b. CONNECT
c. JOIN
d. LINK

answer: c. JOIN 

Jenis JOIN yang hanya menampilkan data jika kedua tabel memiliki pasangan adalah...
a. LEFT JOIN
b. RIGHT JOIN
c. INNER JOIN
d. FULL JOIN

answer: c. INNER JOIN 

Apa yang terjadi pada LEFT JOIN jika data di tabel kanan tidak ditemukan?
a. Baris data tidak ditampilkan
b. Data tabel kanan berisi NULL
c. Error
d. Data tabel kiri terhapus

answer: b. Data tabel kanan berisi NULL 

Fungsi agregasi untuk menghitung jumlah baris data adalah...
a. SUM()
b. AVG()
c. COUNT()
d. MAX()

answer: c. COUNT()

Perintah GROUP BY biasanya digunakan bersamaan dengan...
a. INSERT
b. DELETE
c. Fungsi Agregasi (COUNT, SUM, dll)
d. UPDATE

answer: c. Fungsi Agregasi (COUNT, SUM, dll)

Untuk memfilter hasil setelah melakukan GROUP BY, kita menggunakan...
a. WHERE
b. HAVING
c. LIMIT
d. ORDER BY

answer: b. HAVING 

Apa kegunaan LIMIT dan OFFSET?
a. Untuk validasi data
b. Untuk membuat relasi
c. Untuk Pagination (Halaman)
d. Untuk mengurutkan data

answer: c. Untuk Pagination (Halaman)

Dalam relasi Many-to-Many, kita membutuhkan...
a. 1 Tabel saja
b. 2 Tabel saja
c. 3 Tabel (1 tabel pivot/penghubung)
d. Tidak bisa dilakukan di SQL

answer: c. 3 Tabel (1 tabel pivot/penghubung)

postgres=# \c belanja_online
You are now connected to database "belanja_online" as user "postgres".
belanja_online=# CREATE TABLE products (
belanja_online(# productId SERIAL PRIMARY KEY,
belanja_online(# Name VARCHAR(100),
belanja_online(# Description VARCHAR(100)
belanja_online(# );
CREATE TABLE
belanja_online=# INSERT INTO Products(Name, Description) VALUES ('Entity Framework Extensions', 'Use <a href="https://entityframework-extensions.net/" target="_blank">Entity Framework Extensions</a> to extend your DbContext with high-performance bulk operations.');
ERROR:  value too long for type character varying(100)
belanja_online=# INSERT INTO Product(Name, Description) VALUES ('C# Eval Expression', 'Use <a href="https://eval-expression.net/" target="_blank">C# Eval Expression</a> to compile and execute C# code at runtime.');
ERROR:  relation "product" does not exist
LINE 1: INSERT INTO Product(Name, Description) VALUES ('C# Eval Expr...
                    ^
belanja_online=# INSERT INTO ProductS(Name, Description) VALUES ('C# Eval Expression', 'Use <a href="https://eval-expression.net/" target="_blank">C# Eval Expression</a> to compile and execute C# code at runtime.');
ERROR:  value too long for type character varying(100)
belanja_online=# INSERT INTO products(Name, Description\q
PS C:\Users\Hype AMD> psql -U postgres
Password for user postgres:

psql (18.1)
WARNING: Console code page (437) differs from Windows code page (1252)
         8-bit characters might not work correctly. See psql reference
         page "Notes for Windows users" for details.
Type "help" for help.

postgres=# \c toko_laptop_db
You are now connected to database "toko_laptop_db" as user "postgres".
toko_laptop_db=# CREATE TABLE users(
toko_laptop_db(# id SERIAL PRIMARY KEY,
toko_laptop_db(# Name VARCHAR(50) UNIQUE NOT NULL,
toko_laptop_db(# Email VARCHAR(100) UNIQUE NOT NULL
toko_laptop_db(# );
CREATE TABLE
toko_laptop_db=# \dt
          List of tables
 Schema | Name  | Type  |  Owner
--------+-------+-------+----------
 public | items | table | postgres
 public | users | table | postgres
(2 rows)


toko_laptop_db=# \d usera
Did not find any relation named "usera".
toko_laptop_db=# \d users
                                    Table "public.users"
 Column |          Type          | Collation | Nullable |              Default
--------+------------------------+-----------+----------+-----------------------------------
 id     | integer                |           | not null | nextval('users_id_seq'::regclass)
 name   | character varying(50)  |           | not null |
 email  | character varying(100) |           | not null |
Indexes:
    "users_pkey" PRIMARY KEY, btree (id)
    "users_email_key" UNIQUE CONSTRAINT, btree (email)
    "users_name_key" UNIQUE CONSTRAINT, btree (name)


toko_laptop_db=# CREATE TABLE orders(
toko_laptop_db(# id SERIAL PRIMARY KEY,
toko_laptop_db(# name VARCHAR(100) NOT NULL
toko_laptop_db(# ;
toko_laptop_db(# SDKAEF;PAODAKDODW);
ERROR:  syntax error at or near ";"
LINE 4: ;
        ^
toko_laptop_db=# CREATE TABLE orders(
toko_laptop_db(# id SERIAL PRIMARY KEY,
toko_laptop_db(# total_price DECIMAL(12,2) NOT NULL,
toko_laptop_db(# order_data TIMESTAMP DEFAULT CURRENT _TIMESTAMP,
toko_laptop_db(# user_id INT REFERENCES users(id) ON DELETE CASCADE
toko_laptop_db(# );
ERROR:  syntax error at or near "_TIMESTAMP"
LINE 4: order_data TIMESTAMP DEFAULT CURRENT _TIMESTAMP,
                                             ^
toko_laptop_db=# CREATE TABLE orders(
toko_laptop_db(# id SERIAL PRIMARY KEY,
toko_laptop_db(# total_price DECIMAL(12,2) NOT NULL,
toko_laptop_db(# order_data TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
toko_laptop_db(# user_id INT REFERENCES users(id) ON DELETE CASCADE
toko_laptop_db(# );
CREATE TABLE
toko_laptop_db=# CREATE TABLE categories(
toko_laptop_db(# id SERIAL PRIMARY KEY,
toko_laptop_db(# name VARCHAR(100) NOT NULL
toko_laptop_db(# );
CREATE TABLE
toko_laptop_db=# DROP TABLE items
toko_laptop_db-# DROP TABLE items;
ERROR:  syntax error at or near "DROP"
LINE 2: DROP TABLE items;
        ^
toko_laptop_db=# DROP TABLE items;
DROP TABLE
toko_laptop_db=# \dt
             List of tables
 Schema |    Name    | Type  |  Owner
--------+------------+-------+----------
 public | categories | table | postgres
 public | orders     | table | postgres
 public | users      | table | postgres
(3 rows)


toko_laptop_db=# CREATE TABLE items(
toko_laptop_db(# id SERIAL PRIMARY KEY,
toko_laptop_db(# name VARCHAR(150) NOT NULL,
toko_laptop_db(# price DECIMAL(12,2) NOT NULL,
toko_laptop_db(# category_id INT REFERENCES categories(id) ON DELETE SET NULL
toko_laptop_db(# );
CREATE TABLE
toko_laptop_db=# INSERT INTO users (username, email) VALUES
toko_laptop_db-# ('fikri', 'fikri@gmail.com'),
toko_laptop_db-# ('budi', 'budi@yahoo.com'),
toko_laptop_db-# ('ani', 'ani@gmail.com'),
toko_laptop_db-# ('rahmat', 'rahmat@mail.com'),
toko_laptop_db-# ('dian', 'dian@mail.com'),
toko_laptop_db-# ('putri', 'putri@gmail.com'),
toko_laptop_db-# ('agus', 'agus@mail.com'),
toko_laptop_db-# ('ridwan', 'ridwan@mail.com'),
toko_laptop_db-# ('farhan', 'farhan@mail.com'),
toko_laptop_db-# ('yuni', 'yuni@mail.com'),
toko_laptop_db-# ('kiki', 'kiki@mail.com'),
toko_laptop_db-# ('linda', 'linda@mail.com'),
toko_laptop_db-# ('tomi', 'tomi@mail.com'),
toko_laptop_db-# ('kevin', 'kevin@mail.com'),
toko_laptop_db-# ('nina', 'nina@mail.com'),
toko_laptop_db-# ('riko', 'riko@mail.com'),
toko_laptop_db-# ('wanda', 'wanda@mail.com'),
toko_laptop_db-# ('hendra', 'hendra@mail.com'),
toko_laptop_db-# ('sari', 'sari@mail.com'),
toko_laptop_db-# ('galih', 'galih@mail.com');
ERROR:  column "username" of relation "users" does not exist
LINE 1: INSERT INTO users (username, email) VALUES
                           ^
toko_laptop_db=# \D USERS
invalid command \D
Try \? for help.
toko_laptop_db=# \d users
                                    Table "public.users"
 Column |          Type          | Collation | Nullable |              Default
--------+------------------------+-----------+----------+-----------------------------------
 id     | integer                |           | not null | nextval('users_id_seq'::regclass)
 name   | character varying(50)  |           | not null |
 email  | character varying(100) |           | not null |
Indexes:
    "users_pkey" PRIMARY KEY, btree (id)
    "users_email_key" UNIQUE CONSTRAINT, btree (email)
    "users_name_key" UNIQUE CONSTRAINT, btree (name)
Referenced by:
    TABLE "orders" CONSTRAINT "orders_user_id_fkey" FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE


toko_laptop_db=# INSERT INTO users (name, email) VALUES
toko_laptop_db-# ('fikri', 'fikri@gmail.com'),
toko_laptop_db-# ('budi', 'budi@yahoo.com'),
toko_laptop_db-# ('ani', 'ani@gmail.com'),
toko_laptop_db-# ('rahmat', 'rahmat@mail.com'),
toko_laptop_db-# ('dian', 'dian@mail.com'),
toko_laptop_db-# ('putri', 'putri@gmail.com'),
toko_laptop_db-# ('agus', 'agus@mail.com'),
toko_laptop_db-# ('ridwan', 'ridwan@mail.com'),
toko_laptop_db-# ('farhan', 'farhan@mail.com'),
toko_laptop_db-# ('yuni', 'yuni@mail.com'),
toko_laptop_db-# ('kiki', 'kiki@mail.com'),
toko_laptop_db-# ('linda', 'linda@mail.com'),
toko_laptop_db-# ('tomi', 'tomi@mail.com'),
toko_laptop_db-# ('kevin', 'kevin@mail.com'),
toko_laptop_db-# ('nina', 'nina@mail.com'),
toko_laptop_db-# ('riko', 'riko@mail.com'),
toko_laptop_db-# ('wanda', 'wanda@mail.com'),
toko_laptop_db-# ('hendra', 'hendra@mail.com'),
toko_laptop_db-# ('sari', 'sari@mail.com'),
toko_laptop_db-# ('galih', 'galih@mail.com');
INSERT 0 20
toko_laptop_db=# INSERT INTO categories (name) VALUES
toko_laptop_db-# ('Laptop'),
toko_laptop_db-# ('Mouse'),
toko_laptop_db-# ('Keyboard'),
toko_laptop_db-# ('Monitor'),
toko_laptop_db-# ('Headset'),
toko_laptop_db-# ('USB Hub'),
toko_laptop_db-# ('Webcam'),
toko_laptop_db-# ('Printer'),
toko_laptop_db-# ('Laptop Stand'),
toko_laptop_db-# ('Cooling Pad');
INSERT 0 10
toko_laptop_db=# INSERT INTO items (name, price, category_id) VALUES
toko_laptop_db-# -- Laptop (1)
toko_laptop_db-# ('Lenovo Thinkpad X1 Carbon', 18500000, 1),
toko_laptop_db-# ('Asus ROG Strix G15', 24000000, 1),
toko_laptop_db-# ('Acer Swift 3', 9800000, 1),
toko_laptop_db-# ('MacBook Air M1', 14500000, 1),
toko_laptop_db-# ('MacBook Pro M2', 24900000, 1),
toko_laptop_db-# ('HP Omen 16', 19000000, 1),
toko_laptop_db-# ('Dell XPS 13', 21000000, 1),
toko_laptop_db-# ('MSI Modern 14', 8500000, 1),
toko_laptop_db-# ('Lenovo Legion 5', 18500000, 1),
toko_laptop_db-# ('Asus TUF Gaming A15', 16500000, 1),
toko_laptop_db-#
toko_laptop_db-# -- Mouse (2)
toko_laptop_db-# ('Logitech M331', 175000, 2),
toko_laptop_db-# ('Razer Viper Mini', 350000, 2),
toko_laptop_db-# ('Fantech X9 Thor', 150000, 2),
toko_laptop_db-# ('Logitech G102', 250000, 2),
toko_laptop_db-# ('Rexus Xierra S5', 120000, 2),
toko_laptop_db-# ('Steelseries Rival 3', 480000, 2),
toko_laptop_db-# ('Razer DeathAdder Essential', 450000, 2),
toko_laptop_db-# ('Fantech P30', 50000, 2),
toko_laptop_db-# ('Logitech MX Master 3', 1500000, 2),
toko_laptop_db-# ('Rexus Arka LX3', 175000, 2),
toko_laptop_db-#
toko_laptop_db-# -- Keyboard (3)
toko_laptop_db-# ('Keychron K2', 850000, 3),
toko_laptop_db-# ('Keychron K6', 890000, 3),
toko_laptop_db-# ('Royal Kludge RK61', 450000, 3),
toko_laptop_db-# ('Razer BlackWidow X', 1600000, 3),
toko_laptop_db-# ('Corsair K70', 1900000, 3),
toko_laptop_db-# ('Logitech K380', 300000, 3),
toko_laptop_db-# ('Fantech Maxfit61', 350000, 3),
toko_laptop_db-# ('Ducky One 2 Mini', 1350000, 3),
toko_laptop_db-# ('Varmilo VA87M', 1750000, 3),
toko_laptop_db-# ('Keychron V1', 1100000, 3),
toko_laptop_db-#
toko_laptop_db-# -- Monitor (4)
toko_laptop_db-# ('Samsung 24 Inch IPS', 1700000, 4),
toko_laptop_db-# ('LG UltraGear 27', 3400000, 4),
toko_laptop_db-# ('AOC 24G2', 2300000, 4),
toko_laptop_db-# ('Xiaomi 27 2K', 3200000, 4),
toko_laptop_db-# ('Asus TUF Gaming VG24', 2800000, 4),
toko_laptop_db-# ('Dell Ultrasharp 25', 4900000, 4),
toko_laptop_db-# ('MSI Optix G241', 2600000, 4),
toko_laptop_db-# ('ViewSonic 24 VA2419', 1500000, 4),
toko_laptop_db-# ('BenQ Zowie XL2411P', 3500000, 4),
toko_laptop_db-# ('HP 22F', 1200000, 4),
toko_laptop_db-#
toko_laptop_db-# -- Headset (5)
toko_laptop_db-# ('Razer Kraken X', 550000, 5),
toko_laptop_db-# ('HyperX Cloud II', 1200000, 5),
toko_laptop_db-# ('Logitech G331', 480000, 5),
toko_laptop_db-# ('Fantech HG11', 175000, 5),
toko_laptop_db-# ('Steelseries Arctis 1', 750000, 5),
toko_laptop_db-# ('JBL Quantum 200', 650000, 5),
toko_laptop_db-# ('Rexus Vonix F30', 140000, 5),
toko_laptop_db-# ('Razer BlackShark V2', 1600000, 5),
toko_laptop_db-# ('Sony WH-CH510', 480000, 5),
toko_laptop_db-# ('Edifier W820BT', 580000, 5),
toko_laptop_db-#
toko_laptop_db-# -- USB Hub (6)
toko_laptop_db-# ('Orico USB Hub 4 Port', 75000, 6),
toko_laptop_db-# ('Ugreen USB 3.0 Hub', 150000, 6),
toko_laptop_db-# ('Anker 4-Port Hub', 300000, 6),
toko_laptop_db-# ('Robot USB Hub', 50000, 6),
toko_laptop_db-# ('Vention USB Hub', 90000, 6),
toko_laptop_db-# ('Baseus USB 3 Hub', 200000, 6),
toko_laptop_db-# ('Belkin USB Hub', 280000, 6),
toko_laptop_db-# ('TP-Link USB Hub', 180000, 6),
toko_laptop_db-# ('Xiaomi USB Hub', 220000, 6),
toko_laptop_db-# ('D-Link USB Hub', 140000, 6),
toko_laptop_db-#
toko_laptop_db-# -- Webcam (7)
toko_laptop_db-# ('Logitech C920', 850000, 7),
toko_laptop_db-# ('Logitech C270', 350000, 7),
toko_laptop_db-# ('Xiaomi IMILAB Webcam', 300000, 7),
toko_laptop_db-# ('Avermedia PW313', 850000, 7),
toko_laptop_db-# ('Razer Kiyo', 1200000, 7),
toko_laptop_db-# ('Fantech WC1', 150000, 7),
toko_laptop_db-# ('Lenovo 300 Full HD', 250000, 7),
toko_laptop_db-# ('Microsoft LifeCam HD-3000', 550000, 7),
toko_laptop_db-# ('HP 1080p Webcam', 400000, 7),
toko_laptop_db-# ('Aukey 1080p Webcam', 350000, 7),
toko_laptop_db-#
toko_laptop_db-# -- Printer (8)
toko_laptop_db-# ('Canon Pixma G2010', 1900000, 8),
toko_laptop_db-# ('Epson L3110', 2100000, 8),
toko_laptop_db-# ('HP DeskJet 2336', 750000, 8),
toko_laptop_db-# ('Brother DCP-T420W', 2500000, 8),
toko_laptop_db-# ('Canon Pixma MG2570S', 550000, 8),
toko_laptop_db-# ('Epson L3150', 2400000, 8),
toko_laptop_db-# ('HP Ink Tank 319', 1500000, 8),
toko_laptop_db-# ('Brother HL-L2351DW', 2200000, 8),
toko_laptop_db-# ('Canon Laser Shot LBP2900', 1500000, 8),
toko_laptop_db-# ('HP LaserJet Pro M12w', 1300000, 8),
toko_laptop_db-#
toko_laptop_db-# -- Laptop Stand (9)
toko_laptop_db-# ('Nillkin Laptop Stand Adjustable', 150000, 9),
toko_laptop_db-# ('Ugreen X-Kit Stand', 350000, 9),
toko_laptop_db-# ('Baseus Folding Stand', 170000, 9),
toko_laptop_db-# ('Orico Aluminum Stand', 250000, 9),
toko_laptop_db-# ('Boyata Laptop Stand', 480000, 9),
toko_laptop_db-# ('IKEA BRÄDA Stand', 120000, 9),
toko_laptop_db-# ('Rain Design mStand', 950000, 9),
toko_laptop_db-# ('Lamicall Laptop Riser', 320000, 9),
toko_laptop_db-# ('WIWU S900', 200000, 9),
toko_laptop_db-# ('Logitech L100 Stand', 250000, 9),
toko_laptop_db-#
toko_laptop_db-# -- Cooling Pad (10)
toko_laptop_db-# ('Cooler Master Notepal X3', 350000, 10),
toko_laptop_db-# ('Fantech NC20', 150000, 10),
toko_laptop_db-# ('NYK Nemesis Cooling', 125000, 10),
toko_laptop_db-# ('DeepCool N200', 180000, 10),
toko_laptop_db-# ('Havit HV-F2056', 250000, 10),
toko_laptop_db-# ('Rexus RCX-8', 165000, 10),
toko_laptop_db-# ('Taffware Cooling Pad X7', 75000, 10),
toko_laptop_db-# ('Zalman ZM-NC3', 270000, 10),
toko_laptop_db-# ('CoolCold K19', 90000, 10),
toko_laptop_db-# ('Marvo FN-30', 80000, 10);
INSERT 0 100
toko_laptop_db=# INSERT INTO orders (total_price, user_id) VALUES
toko_laptop_db-# (50000, 1), (120000, 1), (75000, 2), (300000, 3), (150000, 4),
toko_laptop_db-# (225000, 5), (620000, 6), (875000, 7), (1500000, 8), (2250000, 9),
toko_laptop_db-# (350000, 10), (900000, 11), (450000, 12), (325000, 13), (550000, 14),
toko_laptop_db-# (770000, 15), (990000, 16), (250000, 17), (780000, 18), (1300000, 19),
toko_laptop_db-# (45000, 20), (670000, 2), (980000, 3), (150000, 4), (220000, 5),
toko_laptop_db-# (430000, 6), (1200000, 7), (860000, 8), (1900000, 9), (270000, 10),
toko_laptop_db-# (330000, 11), (410000, 12), (360000, 13), (240000, 14), (550000, 15),
toko_laptop_db-# (490000, 16), (520000, 17), (880000, 18), (300000, 19), (1750000, 20),
toko_laptop_db-# (650000, 1), (700000, 2), (850000, 3), (930000, 4), (1100000, 5),
toko_laptop_db-# (1450000, 6), (1950000, 7), (2600000, 8), (3500000, 9), (1750000, 10);
INSERT 0 50
toko_laptop_db=# SELECT * FROM items
toko_laptop_db-# SELECT * FROM items;
ERROR:  syntax error at or near "SELECT"
LINE 2: SELECT * FROM items;
        ^
toko_laptop_db=# SELECT * FROM items;
 id  |              name               |    price    | category_id
-----+---------------------------------+-------------+-------------
   1 | Lenovo Thinkpad X1 Carbon       | 18500000.00 |           1
   2 | Asus ROG Strix G15              | 24000000.00 |           1
   3 | Acer Swift 3                    |  9800000.00 |           1
   4 | MacBook Air M1                  | 14500000.00 |           1
   5 | MacBook Pro M2                  | 24900000.00 |           1
   6 | HP Omen 16                      | 19000000.00 |           1
   7 | Dell XPS 13                     | 21000000.00 |           1
   8 | MSI Modern 14                   |  8500000.00 |           1
   9 | Lenovo Legion 5                 | 18500000.00 |           1
  10 | Asus TUF Gaming A15             | 16500000.00 |           1
  11 | Logitech M331                   |   175000.00 |           2
  12 | Razer Viper Mini                |   350000.00 |           2
  13 | Fantech X9 Thor                 |   150000.00 |           2
  14 | Logitech G102                   |   250000.00 |           2
  15 | Rexus Xierra S5                 |   120000.00 |           2
  16 | Steelseries Rival 3             |   480000.00 |           2
  17 | Razer DeathAdder Essential      |   450000.00 |           2
  18 | Fantech P30                     |    50000.00 |           2
  19 | Logitech MX Master 3            |  1500000.00 |           2
  20 | Rexus Arka LX3                  |   175000.00 |           2
  21 | Keychron K2                     |   850000.00 |           3
  22 | Keychron K6                     |   890000.00 |           3
  23 | Royal Kludge RK61               |   450000.00 |           3
  24 | Razer BlackWidow X              |  1600000.00 |           3
  25 | Corsair K70                     |  1900000.00 |           3
  26 | Logitech K380                   |   300000.00 |           3
  27 | Fantech Maxfit61                |   350000.00 |           3
  28 | Ducky One 2 Mini                |  1350000.00 |           3
  29 | Varmilo VA87M                   |  1750000.00 |           3
  30 | Keychron V1                     |  1100000.00 |           3
  31 | Samsung 24 Inch IPS             |  1700000.00 |           4
  32 | LG UltraGear 27                 |  3400000.00 |           4
  33 | AOC 24G2                        |  2300000.00 |           4
  34 | Xiaomi 27 2K                    |  3200000.00 |           4
  35 | Asus TUF Gaming VG24            |  2800000.00 |           4
  36 | Dell Ultrasharp 25              |  4900000.00 |           4
  37 | MSI Optix G241                  |  2600000.00 |           4
  38 | ViewSonic 24 VA2419             |  1500000.00 |           4
  39 | BenQ Zowie XL2411P              |  3500000.00 |           4
  40 | HP 22F                          |  1200000.00 |           4
  41 | Razer Kraken X                  |   550000.00 |           5
  42 | HyperX Cloud II                 |  1200000.00 |           5
  43 | Logitech G331                   |   480000.00 |           5
  44 | Fantech HG11                    |   175000.00 |           5
  45 | Steelseries Arctis 1            |   750000.00 |           5
  46 | JBL Quantum 200                 |   650000.00 |           5
  47 | Rexus Vonix F30                 |   140000.00 |           5
  48 | Razer BlackShark V2             |  1600000.00 |           5
  49 | Sony WH-CH510                   |   480000.00 |           5
  50 | Edifier W820BT                  |   580000.00 |           5
  51 | Orico USB Hub 4 Port            |    75000.00 |           6
  52 | Ugreen USB 3.0 Hub              |   150000.00 |           6
  53 | Anker 4-Port Hub                |   300000.00 |           6
  54 | Robot USB Hub                   |    50000.00 |           6
  55 | Vention USB Hub                 |    90000.00 |           6
  56 | Baseus USB 3 Hub                |   200000.00 |           6
  57 | Belkin USB Hub                  |   280000.00 |           6
  58 | TP-Link USB Hub                 |   180000.00 |           6
  59 | Xiaomi USB Hub                  |   220000.00 |           6
  60 | D-Link USB Hub                  |   140000.00 |           6
  61 | Logitech C920                   |   850000.00 |           7
  62 | Logitech C270                   |   350000.00 |           7
  63 | Xiaomi IMILAB Webcam            |   300000.00 |           7
  64 | Avermedia PW313                 |   850000.00 |           7
  65 | Razer Kiyo                      |  1200000.00 |           7
  66 | Fantech WC1                     |   150000.00 |           7
  67 | Lenovo 300 Full HD              |   250000.00 |           7
  68 | Microsoft LifeCam HD-3000       |   550000.00 |           7
  69 | HP 1080p Webcam                 |   400000.00 |           7
  70 | Aukey 1080p Webcam              |   350000.00 |           7
  71 | Canon Pixma G2010               |  1900000.00 |           8
  72 | Epson L3110                     |  2100000.00 |           8
  73 | HP DeskJet 2336                 |   750000.00 |           8
  74 | Brother DCP-T420W               |  2500000.00 |           8
  75 | Canon Pixma MG2570S             |   550000.00 |           8
  76 | Epson L3150                     |  2400000.00 |           8
  77 | HP Ink Tank 319                 |  1500000.00 |           8
  78 | Brother HL-L2351DW              |  2200000.00 |           8
  79 | Canon Laser Shot LBP2900        |  1500000.00 |           8
  80 | HP LaserJet Pro M12w            |  1300000.00 |           8
  81 | Nillkin Laptop Stand Adjustable |   150000.00 |           9
  82 | Ugreen X-Kit Stand              |   350000.00 |           9
  83 | Baseus Folding Stand            |   170000.00 |           9
  84 | Orico Aluminum Stand            |   250000.00 |           9
  85 | Boyata Laptop Stand             |   480000.00 |           9
  86 | IKEA BRÄDA Stand                |   120000.00 |           9
  87 | Rain Design mStand              |   950000.00 |           9
  88 | Lamicall Laptop Riser           |   320000.00 |           9
  89 | WIWU S900                       |   200000.00 |           9
  90 | Logitech L100 Stand             |   250000.00 |           9
  91 | Cooler Master Notepal X3        |   350000.00 |          10
  92 | Fantech NC20                    |   150000.00 |          10
  93 | NYK Nemesis Cooling             |   125000.00 |          10
  94 | DeepCool N200                   |   180000.00 |          10
  95 | Havit HV-F2056                  |   250000.00 |          10
  96 | Rexus RCX-8                     |   165000.00 |          10
  97 | Taffware Cooling Pad X7         |    75000.00 |          10
  98 | Zalman ZM-NC3                   |   270000.00 |          10
  99 | CoolCold K19                    |    90000.00 |          10
 100 | Marvo FN-30                     |    80000.00 |          10
(100 rows)


toko_laptop_db=# SELECT * FROM categories;
 id |     name
----+--------------
  1 | Laptop
  2 | Mouse
  3 | Keyboard
  4 | Monitor
  5 | Headset
  6 | USB Hub
  7 | Webcam
  8 | Printer
  9 | Laptop Stand
 10 | Cooling Pad
(10 rows)


toko_laptop_db=# SELECT * FROM users;
 id |  name  |      email
----+--------+-----------------
  1 | fikri  | fikri@gmail.com
  2 | budi   | budi@yahoo.com
  3 | ani    | ani@gmail.com
  4 | rahmat | rahmat@mail.com
  5 | dian   | dian@mail.com
  6 | putri  | putri@gmail.com
  7 | agus   | agus@mail.com
  8 | ridwan | ridwan@mail.com
  9 | farhan | farhan@mail.com
 10 | yuni   | yuni@mail.com
 11 | kiki   | kiki@mail.com
 12 | linda  | linda@mail.com
 13 | tomi   | tomi@mail.com
 14 | kevin  | kevin@mail.com
 15 | nina   | nina@mail.com
 16 | riko   | riko@mail.com
 17 | wanda  | wanda@mail.com
 18 | hendra | hendra@mail.com
 19 | sari   | sari@mail.com
 20 | galih  | galih@mail.com
(20 rows)


toko_laptop_db=# SELECT * FROM orders;
 id | total_price |         order_data         | user_id
----+-------------+----------------------------+---------
  1 |    50000.00 | 2025-12-09 09:05:17.801447 |       1
  2 |   120000.00 | 2025-12-09 09:05:17.801447 |       1
  3 |    75000.00 | 2025-12-09 09:05:17.801447 |       2
  4 |   300000.00 | 2025-12-09 09:05:17.801447 |       3
  5 |   150000.00 | 2025-12-09 09:05:17.801447 |       4
  6 |   225000.00 | 2025-12-09 09:05:17.801447 |       5
  7 |   620000.00 | 2025-12-09 09:05:17.801447 |       6
  8 |   875000.00 | 2025-12-09 09:05:17.801447 |       7
  9 |  1500000.00 | 2025-12-09 09:05:17.801447 |       8
 10 |  2250000.00 | 2025-12-09 09:05:17.801447 |       9
 11 |   350000.00 | 2025-12-09 09:05:17.801447 |      10
 12 |   900000.00 | 2025-12-09 09:05:17.801447 |      11
 13 |   450000.00 | 2025-12-09 09:05:17.801447 |      12
 14 |   325000.00 | 2025-12-09 09:05:17.801447 |      13
 15 |   550000.00 | 2025-12-09 09:05:17.801447 |      14
 16 |   770000.00 | 2025-12-09 09:05:17.801447 |      15
 17 |   990000.00 | 2025-12-09 09:05:17.801447 |      16
 18 |   250000.00 | 2025-12-09 09:05:17.801447 |      17
 19 |   780000.00 | 2025-12-09 09:05:17.801447 |      18
 20 |  1300000.00 | 2025-12-09 09:05:17.801447 |      19
 21 |    45000.00 | 2025-12-09 09:05:17.801447 |      20
 22 |   670000.00 | 2025-12-09 09:05:17.801447 |       2
 23 |   980000.00 | 2025-12-09 09:05:17.801447 |       3
 24 |   150000.00 | 2025-12-09 09:05:17.801447 |       4
 25 |   220000.00 | 2025-12-09 09:05:17.801447 |       5
 26 |   430000.00 | 2025-12-09 09:05:17.801447 |       6
 27 |  1200000.00 | 2025-12-09 09:05:17.801447 |       7
 28 |   860000.00 | 2025-12-09 09:05:17.801447 |       8
 29 |  1900000.00 | 2025-12-09 09:05:17.801447 |       9
 30 |   270000.00 | 2025-12-09 09:05:17.801447 |      10
 31 |   330000.00 | 2025-12-09 09:05:17.801447 |      11
 32 |   410000.00 | 2025-12-09 09:05:17.801447 |      12
 33 |   360000.00 | 2025-12-09 09:05:17.801447 |      13
 34 |   240000.00 | 2025-12-09 09:05:17.801447 |      14
 35 |   550000.00 | 2025-12-09 09:05:17.801447 |      15
 36 |   490000.00 | 2025-12-09 09:05:17.801447 |      16
 37 |   520000.00 | 2025-12-09 09:05:17.801447 |      17
 38 |   880000.00 | 2025-12-09 09:05:17.801447 |      18
 39 |   300000.00 | 2025-12-09 09:05:17.801447 |      19
 40 |  1750000.00 | 2025-12-09 09:05:17.801447 |      20
 41 |   650000.00 | 2025-12-09 09:05:17.801447 |       1
 42 |   700000.00 | 2025-12-09 09:05:17.801447 |       2
 43 |   850000.00 | 2025-12-09 09:05:17.801447 |       3
 44 |   930000.00 | 2025-12-09 09:05:17.801447 |       4
 45 |  1100000.00 | 2025-12-09 09:05:17.801447 |       5
 46 |  1450000.00 | 2025-12-09 09:05:17.801447 |       6
 47 |  1950000.00 | 2025-12-09 09:05:17.801447 |       7
 48 |  2600000.00 | 2025-12-09 09:05:17.801447 |       8
 49 |  3500000.00 | 2025-12-09 09:05:17.801447 |       9
 50 |  1750000.00 | 2025-12-09 09:05:17.801447 |      10
(50 rows)


toko_laptop_db=#
toko_laptop_db=#
toko_laptop_db=#
toko_laptop_db=#
toko_laptop_db=#
toko_laptop_db=#
toko_laptop_db=#
toko_laptop_db=#
toko_laptop_db=#
toko_laptop_db=# SELECT * FROM LIMIT 3 ORDER BY total_price ASC LIMIT 3;
ERROR:  syntax error at or near "LIMIT"
LINE 1: SELECT * FROM LIMIT 3 ORDER BY total_price ASC LIMIT 3;
                      ^
toko_laptop_db=# SELECT * FROM LIMIT 3 ORDER BY total_price ASC limit 3;
ERROR:  syntax error at or near "LIMIT"
LINE 1: SELECT * FROM LIMIT 3 ORDER BY total_price ASC limit 3;
                      ^
toko_laptop_db=# SELECT * FROM items ORDER BY total_price ASC limit 3;
ERROR:  column "total_price" does not exist
LINE 1: SELECT * FROM items ORDER BY total_price ASC limit 3;
                                     ^
toko_laptop_db=# SELECT * FROM order ORDER BY total_price ASC limit 3;
ERROR:  syntax error at or near "order"
LINE 1: SELECT * FROM order ORDER BY total_price ASC limit 3;
                      ^
toko_laptop_db=# SELECT * FROM orders ORDER BY total_price ASC limit 3;
 id | total_price |         order_data         | user_id
----+-------------+----------------------------+---------
 21 |    45000.00 | 2025-12-09 09:05:17.801447 |      20
  1 |    50000.00 | 2025-12-09 09:05:17.801447 |       1
  3 |    75000.00 | 2025-12-09 09:05:17.801447 |       2
(3 rows)


toko_laptop_db=# \dt
             List of tables
 Schema |    Name    | Type  |  Owner
--------+------------+-------+----------
 public | categories | table | postgres
 public | items      | table | postgres
 public | orders     | table | postgres
 public | users      | table | postgres
(4 rows)


toko_laptop_db=# select name.items,
toko_laptop_db-# items.id as items_id,
toko_laptop_db-# categories.name
toko_laptop_db-# from items
toko_laptop_db-# join categories on category.id = items.category_id;
ERROR:  missing FROM-clause entry for table "category"
LINE 5: join categories on category.id = items.category_id;
                           ^
toko_laptop_db=# select name.items,
toko_laptop_db-# SELECT * FROM orders ORDER BY total_price ASC limit 3;sls
ERROR:  syntax error at or near "SELECT"
LINE 2: SELECT * FROM orders ORDER BY total_price ASC limit 3;
        ^
toko_laptop_db-# SELECT items.id, items.name, items.price, categories.name as category_name
toko_laptop_db-# FROM items
toko_laptop_db-# JOIN categories ON items.category_id = categories.id;
ERROR:  syntax error at or near "sls"
LINE 1: sls
        ^
toko_laptop_db=# SELECT items.id, items.name, items.price, categories.name as category_name
toko_laptop_db-# FROM items
toko_laptop_db-# JOIN categories ON items.category_id = categories.id;
 id  |              name               |    price    | category_name
-----+---------------------------------+-------------+---------------
   1 | Lenovo Thinkpad X1 Carbon       | 18500000.00 | Laptop
   2 | Asus ROG Strix G15              | 24000000.00 | Laptop
   3 | Acer Swift 3                    |  9800000.00 | Laptop
   4 | MacBook Air M1                  | 14500000.00 | Laptop
   5 | MacBook Pro M2                  | 24900000.00 | Laptop
   6 | HP Omen 16                      | 19000000.00 | Laptop
   7 | Dell XPS 13                     | 21000000.00 | Laptop
   8 | MSI Modern 14                   |  8500000.00 | Laptop
   9 | Lenovo Legion 5                 | 18500000.00 | Laptop
  10 | Asus TUF Gaming A15             | 16500000.00 | Laptop
  11 | Logitech M331                   |   175000.00 | Mouse
  12 | Razer Viper Mini                |   350000.00 | Mouse
  13 | Fantech X9 Thor                 |   150000.00 | Mouse
  14 | Logitech G102                   |   250000.00 | Mouse
  15 | Rexus Xierra S5                 |   120000.00 | Mouse
  16 | Steelseries Rival 3             |   480000.00 | Mouse
  17 | Razer DeathAdder Essential      |   450000.00 | Mouse
  18 | Fantech P30                     |    50000.00 | Mouse
  19 | Logitech MX Master 3            |  1500000.00 | Mouse
  20 | Rexus Arka LX3                  |   175000.00 | Mouse
  21 | Keychron K2                     |   850000.00 | Keyboard
  22 | Keychron K6                     |   890000.00 | Keyboard
  23 | Royal Kludge RK61               |   450000.00 | Keyboard
  24 | Razer BlackWidow X              |  1600000.00 | Keyboard
  25 | Corsair K70                     |  1900000.00 | Keyboard
  26 | Logitech K380                   |   300000.00 | Keyboard
  27 | Fantech Maxfit61                |   350000.00 | Keyboard
  28 | Ducky One 2 Mini                |  1350000.00 | Keyboard
  29 | Varmilo VA87M                   |  1750000.00 | Keyboard
  30 | Keychron V1                     |  1100000.00 | Keyboard
  31 | Samsung 24 Inch IPS             |  1700000.00 | Monitor
  32 | LG UltraGear 27                 |  3400000.00 | Monitor
  33 | AOC 24G2                        |  2300000.00 | Monitor
  34 | Xiaomi 27 2K                    |  3200000.00 | Monitor
  35 | Asus TUF Gaming VG24            |  2800000.00 | Monitor
  36 | Dell Ultrasharp 25              |  4900000.00 | Monitor
  37 | MSI Optix G241                  |  2600000.00 | Monitor
  38 | ViewSonic 24 VA2419             |  1500000.00 | Monitor
  39 | BenQ Zowie XL2411P              |  3500000.00 | Monitor
  40 | HP 22F                          |  1200000.00 | Monitor
  41 | Razer Kraken X                  |   550000.00 | Headset
  42 | HyperX Cloud II                 |  1200000.00 | Headset
  43 | Logitech G331                   |   480000.00 | Headset
  44 | Fantech HG11                    |   175000.00 | Headset
  45 | Steelseries Arctis 1            |   750000.00 | Headset
  46 | JBL Quantum 200                 |   650000.00 | Headset
  47 | Rexus Vonix F30                 |   140000.00 | Headset
  48 | Razer BlackShark V2             |  1600000.00 | Headset
  49 | Sony WH-CH510                   |   480000.00 | Headset
  50 | Edifier W820BT                  |   580000.00 | Headset
  51 | Orico USB Hub 4 Port            |    75000.00 | USB Hub
  52 | Ugreen USB 3.0 Hub              |   150000.00 | USB Hub
  53 | Anker 4-Port Hub                |   300000.00 | USB Hub
  54 | Robot USB Hub                   |    50000.00 | USB Hub
  55 | Vention USB Hub                 |    90000.00 | USB Hub
  56 | Baseus USB 3 Hub                |   200000.00 | USB Hub
  57 | Belkin USB Hub                  |   280000.00 | USB Hub
  58 | TP-Link USB Hub                 |   180000.00 | USB Hub
  59 | Xiaomi USB Hub                  |   220000.00 | USB Hub
  60 | D-Link USB Hub                  |   140000.00 | USB Hub
  61 | Logitech C920                   |   850000.00 | Webcam
  62 | Logitech C270                   |   350000.00 | Webcam
  63 | Xiaomi IMILAB Webcam            |   300000.00 | Webcam
  64 | Avermedia PW313                 |   850000.00 | Webcam
  65 | Razer Kiyo                      |  1200000.00 | Webcam
  66 | Fantech WC1                     |   150000.00 | Webcam
  67 | Lenovo 300 Full HD              |   250000.00 | Webcam
  68 | Microsoft LifeCam HD-3000       |   550000.00 | Webcam
  69 | HP 1080p Webcam                 |   400000.00 | Webcam
  70 | Aukey 1080p Webcam              |   350000.00 | Webcam
  71 | Canon Pixma G2010               |  1900000.00 | Printer
  72 | Epson L3110                     |  2100000.00 | Printer
  73 | HP DeskJet 2336                 |   750000.00 | Printer
  74 | Brother DCP-T420W               |  2500000.00 | Printer
  75 | Canon Pixma MG2570S             |   550000.00 | Printer
  76 | Epson L3150                     |  2400000.00 | Printer
  77 | HP Ink Tank 319                 |  1500000.00 | Printer
  78 | Brother HL-L2351DW              |  2200000.00 | Printer
  79 | Canon Laser Shot LBP2900        |  1500000.00 | Printer
  80 | HP LaserJet Pro M12w            |  1300000.00 | Printer
  81 | Nillkin Laptop Stand Adjustable |   150000.00 | Laptop Stand
  82 | Ugreen X-Kit Stand              |   350000.00 | Laptop Stand
  83 | Baseus Folding Stand            |   170000.00 | Laptop Stand
  84 | Orico Aluminum Stand            |   250000.00 | Laptop Stand
  85 | Boyata Laptop Stand             |   480000.00 | Laptop Stand
  86 | IKEA BRÄDA Stand                |   120000.00 | Laptop Stand
  87 | Rain Design mStand              |   950000.00 | Laptop Stand
  88 | Lamicall Laptop Riser           |   320000.00 | Laptop Stand
  89 | WIWU S900                       |   200000.00 | Laptop Stand
  90 | Logitech L100 Stand             |   250000.00 | Laptop Stand
  91 | Cooler Master Notepal X3        |   350000.00 | Cooling Pad
  92 | Fantech NC20                    |   150000.00 | Cooling Pad
  93 | NYK Nemesis Cooling             |   125000.00 | Cooling Pad
  94 | DeepCool N200                   |   180000.00 | Cooling Pad
  95 | Havit HV-F2056                  |   250000.00 | Cooling Pad
  96 | Rexus RCX-8                     |   165000.00 | Cooling Pad
  97 | Taffware Cooling Pad X7         |    75000.00 | Cooling Pad
  98 | Zalman ZM-NC3                   |   270000.00 | Cooling Pad
  99 | CoolCold K19                    |    90000.00 | Cooling Pad
 100 | Marvo FN-30                     |    80000.00 | Cooling Pad
(100 rows)


toko_laptop_db=# SELECT categories.name, COUNT(items.id) as jumlah_barang
toko_laptop_db-# FROM categories
toko_laptop_db-# LEFT JOIN items ON categories.id = items.category_id
toko_laptop_db-# GROUP BY categories.name;
     name     | jumlah_barang
--------------+---------------
 Laptop Stand |            10
 Webcam       |            10
 Printer      |            10
 Cooling Pad  |            10
 Mouse        |            10
 USB Hub      |            10
 Keyboard     |            10
 Monitor      |            10
 Laptop       |            10
 Headset      |            10
(10 rows)


toko_laptop_db=# SELECT categories.name, MAX(items.price) as harga_tertinggi
toko_laptop_db-# FROM categories
toko_laptop_db-# JOIN items ON categories.id = items.category_id
toko_laptop_db-# GROUP BY categories.name
toko_laptop_db-# ORDER BY harga_tertinggi DESC
toko_laptop_db-# LIMIT 1;
  name  | harga_tertinggi
--------+-----------------
 Laptop |     24900000.00
(1 row)


toko_laptop_db=#