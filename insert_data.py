from pymongo import MongoClient

# 1. Connection (Shobhit wala Cluster)
uri = "mongodb+srv://ershobhit07_db_user:merndb0707srsr@cluster0.qljmmbs.mongodb.net/gym_db?retryWrites=true&w=majority"
client = MongoClient(uri)

# 2. Database & Collection Select
mydb = client["secb"]
mycol = mydb["profile"]

# 3. Data Insert
mycol.insert_one({
    "name": "shobhit saxena",
    "cname": "lion blood"
})

print("SUCCESS: Shobhit Saxena ka data 'secb' database mein save ho gaya!")