#
# Code for Lab Exercises under SSDLC Project
# Developed by CDAC-Hyderabad and IIT Bhilai
# Copyright 2024 
# 
from pydantic import BaseModel
import datetime

class UserCreate(BaseModel):
    email: str
    password: str
    name: str
    
class logindetails(BaseModel):
    email: str
    password: str
        
class TokenSchema(BaseModel):
    access_token: str
    refresh_token: str

class changepassword(BaseModel):
    email: str
    old_password: str
    new_password: str

class TokenCreate(BaseModel):
    user_id: str
    access_token: str
    refresh_token: str
    status: bool
    created_date: datetime.datetime

class CourseCreate(BaseModel):
    name: str
    desc: str
