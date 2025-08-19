#
# Code for Lab Exercises under SSDLC Project
# Developed by CDAC-Hyderabad and IIT Bhilai
# Copyright 2024 
# 
import psycopg2

try:
    # Connect to the default 'postgres' database
    conn = psycopg2.connect(
        #database="cms",
        user="postgres",
        password="satya123",
        host="localhost",
        port="5432"
    )
    conn.autocommit = True

    # Create a cursor
    cursor = conn.cursor()

    # Execute the SQL command to create the database
    db_name = "cms"
    sql = f"CREATE DATABASE {db_name}"
    cursor.execute(sql)

    print("Database has been created successfully!")

except Exception as e:
    print(f"Error: {e}")

finally:
    # Close the connection
    conn.close()

