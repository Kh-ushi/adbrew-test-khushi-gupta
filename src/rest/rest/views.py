from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
import json, logging, os
from pymongo import MongoClient
from datetime import datetime
import logging
from bson import ObjectId

mongo_uri = 'mongodb://' + os.environ["MONGO_HOST"] + ':' + os.environ["MONGO_PORT"]
db = MongoClient(mongo_uri)['test_db']

todos_collections=db.todos

class TodoListView(APIView):

    def get(self, request):
        
        try:
             all_todos=[]
             for todo in todos_collections.find({}):
                  all_todos.append({
                     "id": str(todo["_id"]),
                     "title":todo.get("title"),
                    "description": todo.get("description"),
                    "created_at": todo.get("created_at")
                  })

             return Response(all_todos, status=status.HTTP_200_OK) 
             
        except Exception as e:
            logging.error(f"Error fetching todos: {e}")
            return Response(
                {"error": "Failed to fetch todos"},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )
                 
        
    def post(self, request):
        try:
            title=request.data.get("title")
            description=request.data.get("description")

            

            if not description or not description.strip():
                return Response(
                    {"error":"Description is Required"},
                    status=status.HTTP_400_BAD_REQUEST
                )
            
            
            if not title or not title.strip():
                return Response(
                    {"error":"Description is Required"},
                    status=status.HTTP_400_BAD_REQUEST
                )
            
            todo = {
                "title":title.strip(),
                "description": description.strip(),
                "created_at": datetime.utcnow()
            }

            result=todos_collections.insert_one(todo)

            return Response(
                 {
                    "id": str(result.inserted_id),
                    "title":todo["title"],
                    "description": todo["description"],
                    "created_at": todo["created_at"]
                },

                status=status.HTTP_201_CREATED
            )

        except Exception as e:
               logging.error(f"Error creating todo: {e}")
               return Response(
                {"error": "Failed to create todo"},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
               )
    
    