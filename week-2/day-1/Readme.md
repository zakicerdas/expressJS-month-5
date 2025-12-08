PS C:\Users\Hype AMD> psql -U postgres
Password for user postgres:

psql (18.1)
WARNING: Console code page (437) differs from Windows code page (1252)
         8-bit characters might not work correctly. See psql reference
         page "Notes for Windows users" for details.
Type "help" for help.

postgres=# \c toko_laptop_db
You are now connected to database "toko_laptop_db" as user "postgres".
toko_laptop_db=# CREATE TABLE items (
toko_laptop_db(#     id SERIAL PRIMARY KEY,
toko_laptop_db(#     name VARCHAR(100) NOT NULL,
toko_laptop_db(#     category VARCHAR(50) NOT NULL,
toko_laptop_db(#     price DECIMAL(10, 2) NOT NULL,
toko_laptop_db(#     is_active BOOLEAN DEFAULT true
toko_laptop_db(# );
CREATE TABLE
toko_laptop_db=# \d items
                                     Table "public.items"
  Column   |          Type          | Collation | Nullable |              Default
-----------+------------------------+-----------+----------+-----------------------------------
 id        | integer                |           | not null | nextval('items_id_seq'::regclass)
 name      | character varying(100) |           | not null |
 category  | character varying(50)  |           | not null |
 price     | numeric(10,2)          |           | not null |
 is_active | boolean                |           |          | true
Indexes:
    "items_pkey" PRIMARY KEY, btree (id)


toko_laptop_db=# INSERT INTO items (name, category, price, is_active)
toko_laptop_db-# VALUES ('Laptop ASUS ROG', 'Laptop', 25000000, true);
INSERT 0 1
toko_laptop_db=#
toko_laptop_db=# INSERT INTO items (name, category, price, is_active)
toko_laptop_db-# VALUES ('Mouse Logitech G Pro', 'Aksesoris', 1500000, true);
INSERT 0 1
toko_laptop_db=#
toko_laptop_db=# SELECT * FROM items;
 id |         name         | category  |    price    | is_active
----+----------------------+-----------+-------------+-----------
  1 | Laptop ASUS ROG      | Laptop    | 25000000.00 | t
  2 | Mouse Logitech G Pro | Aksesoris |  1500000.00 | t
(2 rows)


toko_laptop_db=# INSERT INTO items (name, category, price, is_active)
toko_laptop_db-# VALUES ('Mouse Logitech G Pro', 'Aksesoris', 1500000, true);
INSERT 0 1

toko_laptop_db=# INSERT INTO items (name, category, price, is_active)
toko_laptop_db-# VALUES ('Keyboard Mechanical', 'Aksesoris', 25000000, true);
INSERT 0 1
toko_laptop_db=# SELECT * FROM items;
 id |         name         | category  |    price    | is_active
----+----------------------+-----------+-------------+-----------
  1 | Laptop ASUS ROG      | Laptop    | 25000000.00 | t
  2 | Mouse Logitech G Pro | Aksesoris |  1500000.00 | t
  3 | Mouse Logitech G Pro | Aksesoris |  1500000.00 | t
  4 | Keyboard Mechanical  | Aksesoris | 25000000.00 | t
(4 rows)


toko_laptop_db=# INSERT INTO items (name, category, price, is_active)
toko_laptop_db-# VALUES ('Laptop Axioo Hype 5 AMD X3', 'Laptop', 5000000, true);
INSERT 0 1
toko_laptop_db=# SELECT * FROM items;
 id |            name            | category  |    price    | is_active
----+----------------------------+-----------+-------------+-----------
  1 | Laptop ASUS ROG            | Laptop    | 25000000.00 | t
  2 | Mouse Logitech G Pro       | Aksesoris |  1500000.00 | t
  3 | Mouse Logitech G Pro       | Aksesoris |  1500000.00 | t
  4 | Keyboard Mechanical        | Aksesoris | 25000000.00 | t
  5 | Laptop Axioo Hype 5 AMD X3 | Laptop    |  5000000.00 | t
(5 rows)


toko_laptop_db=# INSERT INTO items (name, category, price, is_active)
toko_laptop_db-# VALUES ('Monitor 21 inch', 'Monitor', 2000000, true);
INSERT 0 1
toko_laptop_db=# SELECT * FROM items;
 id |            name            | category  |    price    | is_active
----+----------------------------+-----------+-------------+-----------
  1 | Laptop ASUS ROG            | Laptop    | 25000000.00 | t
  2 | Mouse Logitech G Pro       | Aksesoris |  1500000.00 | t
  3 | Mouse Logitech G Pro       | Aksesoris |  1500000.00 | t
  4 | Keyboard Mechanical        | Aksesoris | 25000000.00 | t
  5 | Laptop Axioo Hype 5 AMD X3 | Laptop    |  5000000.00 | t
  6 | Monitor 21 inch            | Monitor   |  2000000.00 | t
(6 rows)


toko_laptop_db=# SELECT * FROM products WHERE name LIKE '%Laptop%';
ERROR:  relation "products" does not exist
LINE 1: SELECT * FROM products WHERE name LIKE '%Laptop%';
                      ^
toko_laptop_db=# SELECT * FROM items WHERE name LIKE '%Laptop%';
 id |            name            | category |    price    | is_active
----+----------------------------+----------+-------------+-----------
  1 | Laptop ASUS ROG            | Laptop   | 25000000.00 | t
  5 | Laptop Axioo Hype 5 AMD X3 | Laptop   |  5000000.00 | t
(2 rows)


toko_laptop_db=# SELECT * FROM items WHERE price > 5000000;
 id |        name         | category  |    price    | is_active
----+---------------------+-----------+-------------+-----------
  1 | Laptop ASUS ROG     | Laptop    | 25000000.00 | t
  4 | Keyboard Mechanical | Aksesoris | 25000000.00 | t
(2 rows)


toko_laptop_db=# UPDATE items
toko_laptop_db-# SET price = 23000000
toko_laptop_db-# WHERE name = 'Laptop ASUS ROG';
UPDATE 1
toko_laptop_db=# SELECT name, price FROM items WHERE name = 'Laptop ASUS ROG';
      name       |    price
-----------------+-------------
 Laptop ASUS ROG | 23000000.00
(1 row)


toko_laptop_db=# SELECT * FROM items ORDER BY price ASC LIMIT 1;
 id |         name         | category  |   price    | is_active
----+----------------------+-----------+------------+-----------
  2 | Mouse Logitech G Pro | Aksesoris | 1500000.00 | t
(1 row)


toko_laptop_db=# DELETE FROM items
toko_laptop_db-# WHERE id = (SELECT id FROM items ORDER BY price ASC LIMIT 1);
DELETE 1
toko_laptop_db=# SELECT * FROM items ORDER BY price ASC;
 id |            name            | category  |    price    | is_active
----+----------------------------+-----------+-------------+-----------
  3 | Mouse Logitech G Pro       | Aksesoris |  1500000.00 | t
  6 | Monitor 21 inch            | Monitor   |  2000000.00 | t
  5 | Laptop Axioo Hype 5 AMD X3 | Laptop    |  5000000.00 | t
  1 | Laptop ASUS ROG            | Laptop    | 23000000.00 | t
  4 | Keyboard Mechanical        | Aksesoris | 25000000.00 | t
(5 rows)


5. Kuis Pilihan Ganda (Latihan)

Apa kepanjangan dari SQL? 
a. Structured Question Language 
b. Structured Query Language 
c. Simple Query Language 
d. System Query Logic

answer: b. Structured Query Language 

Manakah yang termasuk database Relasional (SQL)? 
a. MongoDB 
b. Redis 
c. PostgreSQL 
d. Firebase

answer: c. PostgreSQL 

Perintah untuk mengambil data dari tabel adalah... 
a. GET 
b. FETCH 
c. SELECT 
d. PULL

answer: c. SELECT 

Tipe data yang paling tepat untuk menyimpan harga barang agar presisi adalah... 
a. INT 
b. FLOAT 
c. DECIMAL 
d. TEXT

answer: c. DECIMAL 

Apa fungsi PRIMARY KEY pada sebuah tabel? 
a. Agar kolom bisa kosong 
b. Sebagai pengenal unik setiap baris data 
c. Untuk mengurutkan data secara otomatis 
d. Untuk menghapus data

answer: b. Sebagai pengenal unik setiap baris data 

Query untuk menampilkan data produk yang stoknya habis (0) adalah... 
a. SELECT * FROM products WHERE stock = 0; 
b. SELECT * FROM products WHERE stock IS NULL; 
c. SELECT * FROM products WHERE stock != 0; 
d. GET products WHERE stock = 0;

answer: a. SELECT * FROM products WHERE stock = 0; 

Perintah ORDER BY price DESC artinya... 
a. Urutkan harga dari termurah ke termahal 
b. Urutkan harga dari termahal ke termurah 
c. Hapus data harga 
d. Ambil data harga saja

answer: b. Urutkan harga dari termahal ke termurah

Apa yang terjadi jika kita menjalankan DELETE FROM products; tanpa WHERE? 
a. Error, tidak boleh delete semua 
b. Hanya satu data yang terhapus 
c. Semua data di tabel products akan terhapus 
d. Tabel products akan hilang (ter-drop)

answer: c. Semua data di tabel products akan terhapus 

Untuk mengubah data yang sudah ada, kita menggunakan perintah... 
a. CHANGE 
b. MODIFY 
c. UPDATE 
d. ALTER

answer: c. UPDATE 

Tipe data VARCHAR(50) artinya... 
a. Wajib diisi 50 karakter pas
b. Teks maksimal 50 karakter 
c. Angka maksimal 50 
d. Teks minimal 50 karakter

answer: b. Teks maksimal 50 karakter 