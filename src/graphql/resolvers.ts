import { GraphQLError } from "graphql";
import { db } from "../config/db.js";
import { logger } from "../config/logger.js";
import { employeeTable } from "../db/schema.js";
import { eq } from "drizzle-orm";
import { CreateUser, UpdateUser } from "../types/express.types.js";
import bcrypt from "bcrypt";

export const resolvers = {
  Query: {
    getAllEmployees: async () => {
      try {
        const read = await db.select().from(employeeTable);

        if (read.length === 0) {
          throw new GraphQLError("no user was found", {
            extensions: {
              code: "NOT_FOUND",
              http: {
                status: 404,
              },
            },
          });
        }

        return read;
      } catch (error) {
        if (error instanceof GraphQLError) {
          throw error;
        }

        logger.error(error, "Something went wrong");

        throw new GraphQLError("Failed to fetch employee data from server", {
          extensions: {
            code: "INTERNAL_SERVER_ERROR",
            http: {
              status: 500,
            },
          },
        });
      }
    },

    getEmployeeById: async (_: unknown, { id }: { id: number }) => {
      try {
        const [readById] = await db
          .select()
          .from(employeeTable)
          .where(eq(employeeTable.id, id));

        if (!readById) {
          throw new GraphQLError("user was not found in database", {
            extensions: {
              code: "NOT_FOUND",
              http: {
                status: 404,
              },
            },
          });
        }

        return readById;
      } catch (error) {
        if (error instanceof GraphQLError) {
          throw error;
        }

        logger.error(error, "Something went wrong");

        throw new GraphQLError("Failed to fetch employee data from server", {
          extensions: {
            code: "INTERNAL_SERVER_ERROR",
            http: {
              status: 500,
            },
          },
        });
      }
    },
  },

  Mutation: {
    createEmployee: async (_: unknown, { input }: { input: CreateUser }) => {
      try {
        const hashPassword: string = await bcrypt.hash(input.password, 12);
        const [newuser] = await db
          .insert(employeeTable)
          .values({
            ...input,
            password: hashPassword,
          })
          .returning();

        return newuser;
      } catch (error) {
        if (error instanceof GraphQLError) {
          throw error;
        }

        logger.error(error, "Failed to create employee");
        throw new GraphQLError("internal server error", {
          extensions: {
            code: "INTERNAL_SERVER_ERROR",
            http: {
              status: 500,
            },
          },
        });
      }
    },

    updateEmployee: async (
      _: unknown,
      { id, input }: { id: number; input: UpdateUser },
    ) => {
      try {
        const [updateUser] = await db
          .select()
          .from(employeeTable)
          .where(eq(employeeTable.id, id));

        if (!updateUser) {
          throw new GraphQLError("no user was found or deleted", {
            extensions: {
              code: "NOT_FOUND",
              http: {
                status: 404,
              },
            },
          });
        }

        await db
          .update(employeeTable)
          .set({
            ...input,
          })
          .where(eq(employeeTable.id, id))
          .returning();

        return updateUser;
      } catch (error) {
        if (error instanceof GraphQLError) {
          throw error;
        }

        logger.error("something went wrong");

        throw new GraphQLError("Failed to fetch employee data from server", {
          extensions: {
            code: "INTERNAL_SERVER_ERROR",
            http: {
              status: 500,
            },
          },
        });
      }
    },

    deleteEmployee: async (_: unknown, { id }: { id: number }) => {
      try {
        const [deleteById] = await db
          .delete(employeeTable)
          .where(eq(employeeTable.id, id))
          .returning();

        if (!deleteById) {
          throw new GraphQLError("no user was found or deleted", {
            extensions: {
              code: "NOT_FOUND",
              http: {
                status: 404,
              },
            },
          });
        }

        return deleteById;
      } catch (error) {
        if (error instanceof GraphQLError) {
          throw error;
        }

        logger.error(error, "Something went wrong");

        throw new GraphQLError("internal server error from backend", {
          extensions: {
            code: "INTERNAL_SERVER_ERROR",
            http: {
              status: 500,
            },
          },
        });
      }
    },
  },
};
