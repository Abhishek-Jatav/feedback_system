from fastapi import FastAPI, status, Query
from database import get_database
from models import FeedbackCreate
from datetime import datetime
from pymongo import DESCENDING
from bson import ObjectId
from fastapi import HTTPException
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI()

# Allow frontend React app to access backend
origins = [
    "http://localhost:3000"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,   # frontend origin
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return "API running"

@app.get("/test-db")
async def test_db():
    db = get_database()
    await db.command("ping")
    return {"message": "Database connected"}

@app.post("/feedback", status_code=status.HTTP_201_CREATED)
async def create_feedback(feedback: FeedbackCreate):
    db = get_database()

    feedback_dict = feedback.dict()
    feedback_dict["created_at"] = datetime.utcnow()

    result = await db.feedbacks.insert_one(feedback_dict)

    saved_feedback = await db.feedbacks.find_one({"_id": result.inserted_id})
    saved_feedback["_id"] = str(saved_feedback["_id"])

    return saved_feedback


# ✅ ONLY ONE /feedback route
@app.get("/feedback")
async def get_feedbacks(rating: int = Query(None, ge=1, le=5)):
    db = get_database()

    filter_query = {}
    if rating is not None:
        filter_query["rating"] = rating

    feedback_list = []
    cursor = db.feedbacks.find(filter_query).sort("created_at", DESCENDING)

    async for document in cursor:
        document["_id"] = str(document["_id"])
        feedback_list.append(document)

    return feedback_list


@app.get("/feedback/average")
async def feedback_average():
    db = get_database()

    pipeline = [
        {
            "$group": {
                "_id": None,
                "average_rating": {"$avg": "$rating"},
                "total_feedbacks": {"$sum": 1}
            }
        }
    ]

    result = await db.feedbacks.aggregate(pipeline).to_list(length=1)

    if result:
        return {
            "average_rating": round(result[0]["average_rating"], 2),
            "total_feedbacks": result[0]["total_feedbacks"]
        }
    else:
        return {
            "average_rating": 0,
            "total_feedbacks": 0
        }


@app.delete("/feedback/{feedback_id}")
async def delete_feedback(feedback_id: str):
    db = get_database()

    result = await db.feedbacks.delete_one({"_id": ObjectId(feedback_id)})

    if result.deleted_count == 1:
        return {"message": "Feedback deleted successfully"}
    else:
        raise HTTPException(status_code=404, detail="Feedback not found")