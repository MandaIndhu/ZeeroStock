CREATE TABLE suppliers (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  city TEXT NOT NULL
);

CREATE TABLE inventory (
  id INTEGER PRIMARY KEY,
  supplier_id INTEGER,
  product_name TEXT NOT NULL,
  quantity INTEGER,
  price REAL,
  FOREIGN KEY (supplier_id) REFERENCES suppliers(id)
);