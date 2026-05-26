// @ts-ignore
import { connectDb, closeDb } from "../clients/mongodbClient.js";

const dbName = "auth";

const db = await connectDb(dbName);

const jsonSchemas = [
  {
    collName: "users",
    jsonSchema: {
      $jsonSchema: {
        required: ["_id", "firstName", "email", "role", "password"],
        additionalProperties: false,
        properties: {
          _id: {
            bsonType: "objectId",
          },
          firstName: {
            bsonType: "string",
            minLength: 2,
            description: "first name must be a string and at least 2 characters long",
          },
          lastName: {
            bsonType: "string",
            description: "last name must be a string and is required",
          },
          email: {
            bsonType: "string",
            description: "email must be a string and is required",
          },
          role: {
            bsonType: "string",
            enum: ["super_admin", "admin", "user"],
            description: "must be one of: super_admin, admin, user",
          },
          password: {
            bsonType: "string",
            description: "password is required and must be a string",
          },
          hobbies: {
            bsonType: "array",
            items: {
              bsonType: "string",
            },
          },
          // address: {
          //   required: ["city", "pincode"],
          //   additionalProperties: false,
          //   properties: {
          //     city: {
          //       bsonType: "string",
          //       description: "city must be a string and is required",
          //     },
          //     pincode: {
          //       bsonType: "int",
          //       description: "pincode must be a number and is required",
          //     },
          //   },
          // },
          createdAt: {
            bsonType: "date",
          },
          updatedAt: {
            bsonType: "date",
          },
          __v: {
            bsonType: "int",
          },
        },
      },
    },
  },
];

const createCollWithSchema = async (
  colName: string,
  jsonSchema: object,
  va: string = "error",
  vl: string = "strict",
) => {
  const docs = await db.command({
    collMod: colName,
    validator: jsonSchema,
    validationAction: va,
    validationLevel: vl,
  });
  return docs;
};

const updateCollSchema = async (collName: string, va: string = "error", vl: string = "strict") => {
  const col = db.collection(collName);
  const options = await col.options();

  const schema = options?.validator?.$jsonSchema;
  // console.dir(schema, { depth: null, colors: true });

  //update properties of schema
  schema.required.pop("age");
  schema.properties.email = {
    bsonType: "string",
    description: "email must be a string and is required",
  };

  await db.command({
    collMod: collName,
    validator: schema,
    validationAction: va,
    validationLevel: vl,
  });
};

//for creatign a indexes mongodb database level
// const createIndex = await db.collection('mem').createIndex({ email: 1 }, { unique: true });
// const dropIndex = await db.collection('mem').dropIndex("email_1");
// console.log(memIndex);

//create collections with json schema validation
for (const { collName, jsonSchema } of jsonSchemas) {
  try {
    const doc = await createCollWithSchema(collName, jsonSchema);
    if (doc.ok) {
      console.log(`Collection ${collName} created/updated with schema validation on ${dbName}.`);

      // const indexes = await db.collection(collName).createIndex({ email: 1 }, { unique: true });
      // console.log(`Indexes created for collection ${collName}:`, indexes);
    }
  } catch (err) {
    console.error(`Error creating/updating collection ${collName}:`, err);
  }
}

// await updateCollSchema('user');

await closeDb();
