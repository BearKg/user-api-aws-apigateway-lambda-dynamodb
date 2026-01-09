#!/usr/bin/env node
import * as cdk from "aws-cdk-lib/core";
import { UsersApiStack } from "../lib/users-api-stack";
import { DynamoDBStack } from "../lib/dynamodb-stack";

const app = new cdk.App();

// create DynamoDB stack
const dynamodbStack = new DynamoDBStack(app, "DynamoDBStack");

// create lambda stack with table name
const usersApiStack = new UsersApiStack(app, "UsersApiStack", {
  dynamodbStack,
});

usersApiStack.addDependency(dynamodbStack);
