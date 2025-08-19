#
# Code for Lab Exercises under SSDLC Project
# Developed by CDAC-Hyderabad and IIT Bhilai
# Copyright 2024 
# 
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

#PostgreSQL connection URL
DB_URL = "postgresql://cmsuser:cmspwd@127.0.0.1:5432/cms"

#create postgres enging instance
engine = create_engine(DB_URL)

# create declarative instance
Base = declarative_base()

#create session local class for session
SessionLoc = sessionmaker(bind=engine, expire_on_commit=False)
