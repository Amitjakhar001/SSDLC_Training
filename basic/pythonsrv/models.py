#
# Code for Lab Exercises under SSDLC Project
# Developed by CDAC-Hyderabad and IIT Bhilai
# Copyright 2024 
# 
from sqlalchemy import Column, Integer, String, DateTime, Boolean
from database import Base,engine
import datetime

class User(Base):
    __tablename__ = 'users'
    id = Column(Integer, primary_key=True)
    email = Column(String(100),unique=True,nullable=False)
    password = Column(String(100),nullable=False)
    name = Column(String(150),nullable=False)

class Course(Base):
    __tablename__ = 'courses'
    id = Column(Integer, primary_key=True)
    courseName = Column(String(100),unique=True,nullable=False)
    description = Column(String(500),nullable=False)
    creationDate = Column(DateTime, default=datetime.datetime.now)
    
class TokenTable(Base):
    __tablename__ = "token"
    user_id = Column(Integer)
    access_toke = Column(String(450), primary_key=True)
    refresh_toke = Column(String(450),nullable=False)
    status = Column(Boolean)
    created_date = Column(DateTime, default=datetime.datetime.now)
    
Base.metadata.create_all(engine)
