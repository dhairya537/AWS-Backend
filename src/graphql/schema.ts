export const schema = `#graphql

type User {
    id : Int!
    name : String!
    username : String!
    email : String!
    age : Int!
    city : String!
    country : String!
    isActive : Boolean!
}

input CreateEmployeInput {
    name  : String!
    username : String!
    email : String!
    password : String!
    age : Int!
    city : String!
    country : String!
    isActive : Boolean!
}

input UpdateEmployeeInput {
    name  : String
    username : String
    email : String
    age : Int
    city : String
    country : String
    isActive : Boolean
}

type Query{
    getAllEmployees : [User!]!
    getEmployeeById(id: Int!): User
}

type Mutation {
    createEmployee(input :CreateEmployeInput!): User!
    updateEmployee(id : Int! , input :UpdateEmployeeInput!) :User
    deleteEmployee(id : Int!): User
}

`;
