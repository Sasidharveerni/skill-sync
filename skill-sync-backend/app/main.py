from fastapi import FastAPI, HTTPException, Depends, status, Query, Body
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from pymongo import MongoClient, ASCENDING, DESCENDING
from pymongo.errors import DuplicateKeyError
from datetime import datetime, timedelta
from typing import List, Optional, Dict, Any
import jwt  # Using PyJWT instead of python-jose
from passlib.context import CryptContext
from bson import ObjectId
import os
from dotenv import load_dotenv
from pydantic import BaseModel, EmailStr, field_validator, Field, validator
import uuid

# Load environment variables
load_dotenv()

# Initialize FastAPI
app = FastAPI(
    title="SkillSync Exchange API",
    description="Peer-to-Peer Skill Matching & Knowledge Sharing Platform",
    version="1.0.0"
)

# CORS middleware - IMPORTANT: Must be added before other middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific origins like ["http://localhost:5173"]
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# MongoDB connection
MONGODB_URL = os.getenv("MONGODB_URL", "mongodb://localhost:27017/")
client = MongoClient(MONGODB_URL)
db = client["skillsync_db"]

# Collections
users_collection = db["users"]
matches_collection = db["matches"]
friends_collection = db["friends"]
notifications_collection = db["notifications"]
sessions_collection = db["sessions"]

# Create indexes
users_collection.create_index([("email", ASCENDING)], unique=True)
users_collection.create_index([("username", ASCENDING)], unique=True)
matches_collection.create_index([("requester_id", ASCENDING), ("recipient_id", ASCENDING)])
matches_collection.create_index([("status", ASCENDING)])
friends_collection.create_index([("user_id", ASCENDING), ("friend_id", ASCENDING)], unique=True)

# Security - FIXED: Using only bcrypt to avoid the 72-byte limitation issue
SECRET_KEY = os.getenv("SECRET_KEY", "your-secret-key-change-in-production")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

# FIXED: Removed bcrypt_sha256 which was causing the password length issue
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/auth/login")

# Pydantic Models
class UserBase(BaseModel):
    username: str
    email: EmailStr
    full_name: Optional[str] = None
    bio: Optional[str] = None
    location: Optional[str] = None
    mobile: Optional[str] = None
    skills: List[str] = []
    looking_for: List[str] = []
    experience_level: Optional[str] = "beginner"
    availability: Optional[str] = "flexible"
    profile_picture: Optional[str] = None

class UserCreate(UserBase):
    password: str
    
    @field_validator('password')
    def validate_password(cls, v):
        if len(v) < 6:
            raise ValueError('Password must be at least 6 characters long')
        # ADDED: Ensure password isn't too long for bcrypt (72 bytes max)
        if len(v.encode('utf-8')) > 72:
            raise ValueError('Password is too long (max 72 bytes)')
        return v

class UserUpdate(BaseModel):
    full_name: Optional[str] = None
    bio: Optional[str] = None
    location: Optional[str] = None
    mobile: Optional[str] = None
    skills: Optional[List[str]] = None
    looking_for: Optional[List[str]] = None
    experience_level: Optional[str] = None
    availability: Optional[str] = None
    profile_picture: Optional[str] = None

class UserResponse(UserBase):
    id: str
    is_active: bool
    created_at: datetime
    updated_at: datetime
    
    class Config:
        json_encoders = {
            ObjectId: str
        }

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str
    user: UserResponse

class MatchRequest(BaseModel):
    recipient_id: str
    message: Optional[str] = None
    proposed_skill: Optional[str] = None
    requested_skill: Optional[str] = None

class MatchResponse(BaseModel):
    id: str
    requester_id: str
    recipient_id: str
    status: str
    message: Optional[str] = None
    proposed_skill: Optional[str] = None
    requested_skill: Optional[str] = None
    created_at: datetime
    updated_at: datetime

class SessionSchedule(BaseModel):
    match_id: str
    scheduled_time: datetime
    duration_minutes: int = 60
    meeting_link: Optional[str] = None
    agenda: Optional[str] = None

# Helper functions
def verify_password(plain_password, hashed_password):
    """Verify a password against its hash"""
    try:
        # Truncate password to 72 bytes (bcrypt limitation)
        if len(plain_password.encode('utf-8')) > 72:
            password_bytes = plain_password.encode('utf-8')[:72]
            plain_password = password_bytes.decode('utf-8', errors='ignore')
        return pwd_context.verify(plain_password, hashed_password)
    except Exception as e:
        print(f"Password verification error: {e}")
        return False

def get_password_hash(password):
    """Hash a password for storing"""
    try:
        # Truncate password to 72 bytes (bcrypt limitation)
        if len(password.encode('utf-8')) > 72:
            password_bytes = password.encode('utf-8')[:72]
            password = password_bytes.decode('utf-8', errors='ignore')
        return pwd_context.hash(password)
    except Exception as e:
        print(f"Password hashing error: {e}")
        raise



def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

async def get_current_user(token: str = Depends(oauth2_scheme)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id: str = payload.get("sub")
        if user_id is None:
            raise credentials_exception
    except jwt.ExpiredSignatureError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token has expired",
            headers={"WWW-Authenticate": "Bearer"},
        )
    except jwt.InvalidTokenError:
        raise credentials_exception
    
    user = users_collection.find_one({"_id": ObjectId(user_id)})
    if user is None:
        raise credentials_exception
    
    return UserResponse(**{**user, "id": str(user["_id"])})

# Health check
@app.get("/")
async def root():
    return {
        "message": "SkillSync Exchange API",
        "status": "active",
        "version": "1.0.0",
        "docs": "/docs",
        "redoc": "/redoc"
    }

# Auth Routes
@app.post("/api/auth/register", response_model=Token)
async def register(user_data: UserCreate):
    try:
        # Check if user already exists
        existing_user = users_collection.find_one({"$or": [
            {"email": user_data.email},
            {"username": user_data.username}
        ]})
        
        if existing_user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email or username already registered"
            )
        
        # Create user document
        user_dict = user_data.dict()
        user_dict["password_hash"] = get_password_hash(user_data.password)
        del user_dict["password"]
        
        user_dict["is_active"] = True
        user_dict["created_at"] = datetime.utcnow()
        user_dict["updated_at"] = datetime.utcnow()
        
        # Insert user
        result = users_collection.insert_one(user_dict)
        user_dict["id"] = str(result.inserted_id)
        
        # Create access token
        access_token = create_access_token(
            data={"sub": str(result.inserted_id)}
        )
        
        return Token(
            access_token=access_token,
            token_type="bearer",
            user=UserResponse(**user_dict)
        )
    except HTTPException:
        raise
    except Exception as e:
        print(f"Registration error: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Registration failed"
        )

@app.post("/api/auth/login", response_model=Token)
async def login(login_data: LoginRequest):
    try:
        # Find user by email
        user = users_collection.find_one({"email": login_data.email})
        
        if not user:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password"
            )
        
        # Verify password
        if not verify_password(login_data.password, user["password_hash"]):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password"
            )
        
        if not user.get("is_active", True):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Account is deactivated"
            )
        
        # Create access token
        access_token = create_access_token(
            data={"sub": str(user["_id"])}
        )
        
        user_response = UserResponse(**{**user, "id": str(user["_id"])})
        
        return Token(
            access_token=access_token,
            token_type="bearer",
            user=user_response
        )
    except HTTPException:
        raise
    except Exception as e:
        print(f"Login error: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Login failed"
        )

@app.get("/api/auth/me", response_model=UserResponse)
async def get_current_user_profile(current_user: UserResponse = Depends(get_current_user)):
    return current_user

# User Routes
@app.get("/api/users", response_model=List[UserResponse])
async def get_users(
    skip: int = Query(0, ge=0),
    limit: int = Query(10, ge=1, le=100),
    skills: Optional[str] = None,
    location: Optional[str] = None,
    current_user: UserResponse = Depends(get_current_user)
):
    query = {"_id": {"$ne": ObjectId(current_user.id)}, "is_active": True}
    
    if skills:
        skills_list = [skill.strip() for skill in skills.split(",")]
        query["skills"] = {"$in": skills_list}
    
    if location:
        query["location"] = {"$regex": location, "$options": "i"}
    
    users = users_collection.find(query).skip(skip).limit(limit)
    return [UserResponse(**{**user, "id": str(user["_id"])}) for user in users]

@app.get("/api/users/{user_id}", response_model=UserResponse)
async def get_user(user_id: str, current_user: UserResponse = Depends(get_current_user)):
    if not ObjectId.is_valid(user_id):
        raise HTTPException(status_code=400, detail="Invalid user ID")
    
    user = users_collection.find_one({"_id": ObjectId(user_id)})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    return UserResponse(**{**user, "id": str(user["_id"])})

@app.put("/api/users/me", response_model=UserResponse)
async def update_user_profile(
    user_data: UserUpdate,
    current_user: UserResponse = Depends(get_current_user)
):
    update_data = user_data.dict(exclude_unset=True)
    update_data["updated_at"] = datetime.utcnow()
    
    users_collection.update_one(
        {"_id": ObjectId(current_user.id)},
        {"$set": update_data}
    )
    
    updated_user = users_collection.find_one({"_id": ObjectId(current_user.id)})
    return UserResponse(**{**updated_user, "id": str(updated_user["_id"])})

# Skill Cards
@app.get("/api/skill-cards")
async def get_skill_cards(
    skip: int = Query(0, ge=0),
    limit: int = Query(10, ge=1, le=50),
    skills: Optional[str] = None,
    location: Optional[str] = None,
    current_user: UserResponse = Depends(get_current_user)
):
    # Get current user's skills and looking_for
    current_user_data = users_collection.find_one({"_id": ObjectId(current_user.id)})
    current_skills = current_user_data.get("skills", [])
    current_looking_for = current_user_data.get("looking_for", [])
    
    # Build query
    query = {
        "_id": {"$ne": ObjectId(current_user.id)},
        "is_active": True
    }
    
    if skills:
        skills_list = [skill.strip() for skill in skills.split(",")]
        query["skills"] = {"$in": skills_list}
    
    if location:
        query["location"] = {"$regex": location, "$options": "i"}
    
    # Get users
    users = users_collection.find(query).skip(skip).limit(limit)
    
    skill_cards = []
    for user in users:
        # Calculate match score
        user_skills = set(user.get("skills", []))
        user_looking_for = set(user.get("looking_for", []))
        
        skill_match = len(user_skills.intersection(set(current_looking_for)))
        learning_match = len(user_looking_for.intersection(set(current_skills)))
        
        match_score = (skill_match + learning_match) * 20
        
        # Check if there's a pending match
        existing_match = matches_collection.find_one({
            "$or": [
                {"requester_id": current_user.id, "recipient_id": str(user["_id"])},
                {"requester_id": str(user["_id"]), "recipient_id": current_user.id}
            ],
            "status": {"$in": ["pending", "accepted"]}
        })
        
        skill_cards.append({
            "id": str(user["_id"]),
            "username": user["username"],
            "email": user["email"],
            "mobile": user.get("mobile", ""),
            "skills": user.get("skills", []),
            "looking_for": user.get("looking_for", []),
            "bio": user.get("bio", ""),
            "location": user.get("location", ""),
            "rating": user.get("rating", 0.0),
            "match_score": min(100, match_score),
            "is_pending": existing_match is not None,
            "match_status": existing_match.get("status") if existing_match else None,
            "profile_picture": user.get("profile_picture")
        })
    
    # Sort by match score
    skill_cards.sort(key=lambda x: x["match_score"], reverse=True)
    
    return skill_cards

# Match Routes
@app.post("/api/matches/request", response_model=MatchResponse)
async def request_match(
    match_request: MatchRequest,
    current_user: UserResponse = Depends(get_current_user)
):
    # Check if recipient exists
    recipient = users_collection.find_one({"_id": ObjectId(match_request.recipient_id)})
    if not recipient:
        raise HTTPException(status_code=404, detail="Recipient not found")
    
    # Check if match already exists
    existing_match = matches_collection.find_one({
        "requester_id": current_user.id,
        "recipient_id": match_request.recipient_id,
        "status": "pending"
    })
    
    if existing_match:
        raise HTTPException(status_code=400, detail="Match request already sent")
    
    # Create match document
    match_data = {
        "requester_id": current_user.id,
        "recipient_id": match_request.recipient_id,
        "status": "pending",
        "message": match_request.message,
        "proposed_skill": match_request.proposed_skill,
        "requested_skill": match_request.requested_skill,
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    }
    
    result = matches_collection.insert_one(match_data)
    match_id = str(result.inserted_id)
    
    # Create notification
    notification_data = {
        "user_id": match_request.recipient_id,
        "type": "match_request",
        "title": "New Match Request",
        "message": f"{current_user.username} wants to connect with you!",
        "is_read": False,
        "created_at": datetime.utcnow(),
        "match_id": match_id
    }
    notifications_collection.insert_one(notification_data)
    
    return MatchResponse(**{**match_data, "id": match_id})

@app.get("/api/matches/pending", response_model=List[MatchResponse])
async def get_pending_matches(current_user: UserResponse = Depends(get_current_user)):
    matches = matches_collection.find({
        "recipient_id": current_user.id,
        "status": "pending"
    }).sort("created_at", DESCENDING)
    
    return [MatchResponse(**{**match, "id": str(match["_id"])}) for match in matches]

@app.post("/api/matches/{match_id}/accept", response_model=MatchResponse)
async def accept_match(match_id: str, current_user: UserResponse = Depends(get_current_user)):
    if not ObjectId.is_valid(match_id):
        raise HTTPException(status_code=400, detail="Invalid match ID")
    
    match = matches_collection.find_one({"_id": ObjectId(match_id)})
    if not match:
        raise HTTPException(status_code=404, detail="Match not found")
    
    if match["recipient_id"] != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to accept this match")
    
    if match["status"] != "pending":
        raise HTTPException(status_code=400, detail="Match is not pending")
    
    # Update match status
    matches_collection.update_one(
        {"_id": ObjectId(match_id)},
        {"$set": {
            "status": "accepted",
            "updated_at": datetime.utcnow()
        }}
    )
    
    # Add to friends
    try:
        friends_collection.insert_one({
            "user_id": match["requester_id"],
            "friend_id": match["recipient_id"],
            "created_at": datetime.utcnow()
        })
    except DuplicateKeyError:
        pass  # Already friends
    
    try:
        friends_collection.insert_one({
            "user_id": match["recipient_id"],
            "friend_id": match["requester_id"],
            "created_at": datetime.utcnow()
        })
    except DuplicateKeyError:
        pass  # Already friends
    
    # Create notification
    notification_data = {
        "user_id": match["requester_id"],
        "type": "match_accepted",
        "title": "Match Accepted!",
        "message": f"{current_user.username} accepted your match request!",
        "is_read": False,
        "created_at": datetime.utcnow(),
        "match_id": match_id
    }
    notifications_collection.insert_one(notification_data)
    
    updated_match = matches_collection.find_one({"_id": ObjectId(match_id)})
    return MatchResponse(**{**updated_match, "id": match_id})

@app.post("/api/matches/{match_id}/reject", response_model=MatchResponse)
async def reject_match(match_id: str, current_user: UserResponse = Depends(get_current_user)):
    if not ObjectId.is_valid(match_id):
        raise HTTPException(status_code=400, detail="Invalid match ID")
    
    match = matches_collection.find_one({"_id": ObjectId(match_id)})
    if not match:
        raise HTTPException(status_code=404, detail="Match not found")
    
    if match["recipient_id"] != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to reject this match")
    
    matches_collection.update_one(
        {"_id": ObjectId(match_id)},
        {"$set": {
            "status": "rejected",
            "updated_at": datetime.utcnow()
        }}
    )
    
    updated_match = matches_collection.find_one({"_id": ObjectId(match_id)})
    return MatchResponse(**{**updated_match, "id": match_id})

@app.get("/api/matches/accepted", response_model=List[MatchResponse])
async def get_accepted_matches(current_user: UserResponse = Depends(get_current_user)):
    matches = matches_collection.find({
        "$or": [
            {"requester_id": current_user.id},
            {"recipient_id": current_user.id}
        ],
        "status": "accepted"
    }).sort("updated_at", DESCENDING)
    
    return [MatchResponse(**{**match, "id": str(match["_id"])}) for match in matches]

# Friend Routes
@app.get("/api/friends")
async def get_friends(current_user: UserResponse = Depends(get_current_user)):
    friends = friends_collection.find({"user_id": current_user.id})
    
    friend_list = []
    for friend in friends:
        friend_user = users_collection.find_one({"_id": ObjectId(friend["friend_id"])})
        if friend_user:
            friend_list.append({
                "id": friend["friend_id"],
                "username": friend_user["username"],
                "email": friend_user["email"],
                "mobile": friend_user.get("mobile"),
                "skills": friend_user.get("skills", []),
                "looking_for": friend_user.get("looking_for", []),
                "bio": friend_user.get("bio", ""),
                "location": friend_user.get("location", ""),
                "profile_picture": friend_user.get("profile_picture"),
                "connected_since": friend.get("created_at")
            })
    
    return friend_list

@app.delete("/api/friends/{friend_id}")
async def remove_friend(friend_id: str, current_user: UserResponse = Depends(get_current_user)):
    friends_collection.delete_one({
        "user_id": current_user.id,
        "friend_id": friend_id
    })
    
    friends_collection.delete_one({
        "user_id": friend_id,
        "friend_id": current_user.id
    })
    
    return {"message": "Friend removed successfully"}

# Notification Routes
@app.get("/api/notifications")
async def get_notifications(
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    unread_only: bool = False,
    current_user: UserResponse = Depends(get_current_user)
):
    query = {"user_id": current_user.id}
    if unread_only:
        query["is_read"] = False
    
    notifications = notifications_collection.find(query).sort("created_at", DESCENDING).skip(skip).limit(limit)
    
    return [{**notification, "id": str(notification["_id"])} for notification in notifications]

@app.post("/api/notifications/{notification_id}/read")
async def mark_notification_read(notification_id: str, current_user: UserResponse = Depends(get_current_user)):
    if not ObjectId.is_valid(notification_id):
        raise HTTPException(status_code=400, detail="Invalid notification ID")
    
    notification = notifications_collection.find_one({"_id": ObjectId(notification_id)})
    if not notification or notification["user_id"] != current_user.id:
        raise HTTPException(status_code=404, detail="Notification not found")
    
    notifications_collection.update_one(
        {"_id": ObjectId(notification_id)},
        {"$set": {"is_read": True}}
    )
    
    return {"message": "Notification marked as read"}

# Session Routes
@app.post("/api/sessions")
async def create_session(
    session_data: SessionSchedule,
    current_user: UserResponse = Depends(get_current_user)
):
    match = matches_collection.find_one({"_id": ObjectId(session_data.match_id)})
    if not match or match["status"] != "accepted":
        raise HTTPException(status_code=400, detail="Invalid or non-accepted match")
    
    if current_user.id not in [match["requester_id"], match["recipient_id"]]:
        raise HTTPException(status_code=403, detail="Not authorized to schedule session")
    
    session_dict = session_data.dict()
    session_dict["created_by"] = current_user.id
    session_dict["created_at"] = datetime.utcnow()
    session_dict["status"] = "scheduled"
    
    if not session_dict.get("meeting_link"):
        session_dict["meeting_link"] = f"https://meet.skillsync.com/{uuid.uuid4().hex[:8]}"
    
    result = sessions_collection.insert_one(session_dict)
    session_id = str(result.inserted_id)
    
    return {
        "id": session_id,
        **session_dict
    }

@app.get("/api/sessions")
async def get_sessions(
    upcoming_only: bool = True,
    current_user: UserResponse = Depends(get_current_user)
):
    query = {
        "$or": [
            {"created_by": current_user.id}
        ]
    }
    
    matches = matches_collection.find({
        "$or": [
            {"requester_id": current_user.id},
            {"recipient_id": current_user.id}
        ],
        "status": "accepted"
    })
    
    match_ids = [str(match["_id"]) for match in matches]
    if match_ids:
        query["match_id"] = {"$in": match_ids}
    
    if upcoming_only:
        query["scheduled_time"] = {"$gte": datetime.utcnow()}
    
    sessions = sessions_collection.find(query).sort("scheduled_time", ASCENDING)
    
    return [{**session, "id": str(session["_id"])} for session in sessions]

# Stats
@app.get("/api/stats")
async def get_user_stats(current_user: UserResponse = Depends(get_current_user)):
    total_matches = matches_collection.count_documents({
        "$or": [
            {"requester_id": current_user.id},
            {"recipient_id": current_user.id}
        ],
        "status": {"$in": ["accepted", "completed"]}
    })
    
    pending_requests = matches_collection.count_documents({
        "recipient_id": current_user.id,
        "status": "pending"
    })
    
    total_friends = friends_collection.count_documents({
        "user_id": current_user.id
    })
    
    completed_sessions = sessions_collection.count_documents({
        "$or": [
            {"created_by": current_user.id}
        ],
        "status": "completed"
    })
    
    unread_notifications = notifications_collection.count_documents({
        "user_id": current_user.id,
        "is_read": False
    })
    
    return {
        "total_matches": total_matches,
        "pending_requests": pending_requests,
        "total_friends": total_friends,
        "completed_sessions": completed_sessions,
        "unread_notifications": unread_notifications,
        "skills_count": len(current_user.skills),
        "looking_for_count": len(current_user.looking_for)
    }

# Recommendations
@app.get("/api/recommendations")
async def get_skill_recommendations(current_user: UserResponse = Depends(get_current_user)):
    current_skills = set(current_user.skills)
    current_looking_for = set(current_user.looking_for)
    
    recommendations = users_collection.find({
        "_id": {"$ne": ObjectId(current_user.id)},
        "is_active": True,
        "skills": {"$in": list(current_looking_for)}
    }).limit(10)
    
    rec_list = []
    for user in recommendations:
        user_skills = set(user.get("skills", []))
        match_score = len(user_skills.intersection(current_looking_for)) * 25
        
        rec_list.append({
            "id": str(user["_id"]),
            "username": user["username"],
            "skills": user.get("skills", []),
            "can_teach": list(user_skills.intersection(current_looking_for)),
            "match_score": min(100, match_score),
            "bio": user.get("bio", ""),
            "location": user.get("location", ""),
            "profile_picture": user.get("profile_picture")
        })
    
    rec_list.sort(key=lambda x: x["match_score"], reverse=True)
    
    return rec_list

# Initialize database with sample data
@app.on_event("startup")
async def startup_db_client():
    # Check if we need to insert sample data
    if users_collection.count_documents({}) == 0:
        print("Inserting sample data...")
        
        sample_users = [
            {
                "username": "alex_chen",
                "email": "alex@example.com",
                "full_name": "Alex Chen",
                "password_hash": get_password_hash("password123"),
                "skills": ["React.js", "Node.js", "TypeScript"],
                "looking_for": ["UI/UX Design", "Python"],
                "bio": "Full-stack developer passionate about clean code and mentoring",
                "location": "San Francisco, CA",
                "is_active": True,
                "created_at": datetime.utcnow(),
                "updated_at": datetime.utcnow()
            },
            {
                "username": "maria_garcia",
                "email": "maria@example.com",
                "full_name": "Maria Garcia",
                "password_hash": get_password_hash("password123"),
                "skills": ["UI/UX Design", "Figma", "Adobe Creative Suite"],
                "looking_for": ["React.js", "Web Development"],
                "bio": "Product designer with 5+ years experience, love teaching design principles",
                "location": "New York, NY",
                "is_active": True,
                "created_at": datetime.utcnow(),
                "updated_at": datetime.utcnow()
            },
            {
                "username": "david_kim",
                "email": "david@example.com",
                "full_name": "David Kim",
                "password_hash": get_password_hash("password123"),
                "skills": ["Python", "Machine Learning", "Data Analysis"],
                "looking_for": ["Digital Marketing", "Project Management"],
                "bio": "Data scientist looking to expand business skills",
                "location": "Austin, TX",
                "is_active": True,
                "created_at": datetime.utcnow(),
                "updated_at": datetime.utcnow()
            },
            {
                "username": "sarah_johnson",
                "email": "sarah@example.com",
                "full_name": "Sarah Johnson",
                "password_hash": get_password_hash("password123"),
                "skills": ["Digital Marketing", "SEO", "Content Strategy"],
                "looking_for": ["Data Science", "Python"],
                "bio": "Marketing expert with agency background",
                "location": "Chicago, IL",
                "is_active": True,
                "created_at": datetime.utcnow(),
                "updated_at": datetime.utcnow()
            }
        ]
        
        users_collection.insert_many(sample_users)
        print("Sample data inserted successfully!")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)