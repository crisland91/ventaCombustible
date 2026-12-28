import boto3
import os

AWS_REGION = os.getenv("AWS_REGION", "us-east-1")

TABLE_NAME = os.getenv("TABLE_NAME", "venta_m3")

dynamodb = boto3.resource(
    "dynamodb",
    region_name=AWS_REGION
)

table = dynamodb.Table(TABLE_NAME)