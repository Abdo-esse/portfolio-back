import { gql } from 'apollo-server-express';
import { authResolvers } from './resolvers/authResolvers';
import { projectResolvers } from './resolvers/projectResolvers';
import { profileResolvers } from './resolvers/profileResolvers';
import { bioResolvers } from './resolvers/bioResolvers';
import { experienceResolvers } from './resolvers/experienceResolvers';
import { educationResolvers } from './resolvers/educationResolvers';
import { skillResolvers } from './resolvers/skillResolvers';
import { testimonialResolvers } from './resolvers/testimonialResolvers';
import { articleResolvers } from './resolvers/articleResolvers';
import { feedbackResolvers } from './resolvers/feedbackResolvers';

export const typeDefs = gql`
  type User {
    id: ID!
    username: String!
    email: String
    role: String!
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  type Profile {
    id: ID!
    userId: ID!
    bio: String
    avatarUrl: String
    skills: [String!]
  }

  type Project {
    id: ID!
    title: String!
    description: String
    imageUrl: String
    link: String
  }

  type Bio {
    id: ID!
    content: String!
  }

  type Experience {
    id: ID!
    title: String!
    company: String!
    startDate: String!
    endDate: String
    description: String
  }

  type Education {
    id: ID!
    school: String!
    degree: String!
    fieldOfStudy: String
    startDate: String!
    endDate: String
  }

  type Skill {
    id: ID!
    name: String!
    level: String
  }

  type Testimonial {
    id: ID!
    author: String!
    content: String!
  }

  type Article {
    id: ID!
    title: String!
    content: String!
    publishedAt: String!
  }

  type Feedback {
    id: ID!
    name: String!
    email: String
    message: String!
    starNumber: Int
    createdAt: String!
  }

  type Query {
    me: User
    hello: String!
    profiles: [Profile!]!
    projects: [Project!]!
    bios: [Bio!]!
    experiences: [Experience!]!
    educations: [Education!]!
    skills: [Skill!]!
    testimonials: [Testimonial!]!
    articles: [Article!]!
    feedbacks: [Feedback!]!
  }

  type Mutation {
    login(username: String!, password: String!): AuthPayload!

    # Admin mutations
    createProfile(userId: ID!, bio: String, avatarUrl: String, skills: [String!]): Profile!
    updateProfile(id: ID!, bio: String, avatarUrl: String, skills: [String!]): Profile!
    deleteProfile(id: ID!): Boolean!

    createProject(title: String!, description: String, imageUrl: String, link: String): Project!
    updateProject(id: ID!, title: String, description: String, imageUrl: String, link: String): Project!
    deleteProject(id: ID!): Boolean!

    createBio(content: String!): Bio!
    updateBio(id: ID!, content: String!): Bio!
    deleteBio(id: ID!): Boolean!

    createExperience(title: String!, company: String!, startDate: String!, endDate: String, description: String): Experience!
    updateExperience(id: ID!, title: String, company: String, startDate: String, endDate: String, description: String): Experience!
    deleteExperience(id: ID!): Boolean!

    createEducation(school: String!, degree: String!, fieldOfStudy: String, startDate: String!, endDate: String): Education!
    updateEducation(id: ID!, school: String, degree: String, fieldOfStudy: String, startDate: String, endDate: String): Education!
    deleteEducation(id: ID!): Boolean!

    createSkill(name: String!, level: String): Skill!
    updateSkill(id: ID!, name: String, level: String): Skill!
    deleteSkill(id: ID!): Boolean!

    createTestimonial(author: String!, content: String!): Testimonial!
    updateTestimonial(id: ID!, author: String, content: String): Testimonial!
    deleteTestimonial(id: ID!): Boolean!

    createArticle(title: String!, content: String!): Article!
    updateArticle(id: ID!, title: String, content: String): Article!
    deleteArticle(id: ID!): Boolean!

    createFeedback(name: String!, email: String, message: String!, starNumber: Int): Feedback!
    updateFeedback(id: ID!, name: String, email: String, message: String, starNumber: Int): Feedback!
    deleteFeedback(id: ID!): Boolean!
  }
`;

export const resolvers = {
  Query: {
    me: authResolvers.Query.me,
    hello: () => "Hello world 👋",
    ...profileResolvers.Query,
    ...projectResolvers.Query,
    ...bioResolvers.Query,
    ...experienceResolvers.Query,
    ...educationResolvers.Query,
    ...skillResolvers.Query,
    ...testimonialResolvers.Query,
    ...articleResolvers.Query,
    ...feedbackResolvers.Query,
  },
  Mutation: {
    login: authResolvers.Mutation.login,
    ...profileResolvers.Mutation,
    ...projectResolvers.Mutation,
    ...bioResolvers.Mutation,
    ...experienceResolvers.Mutation,
    ...educationResolvers.Mutation,
    ...skillResolvers.Mutation,
    ...testimonialResolvers.Mutation,
    ...articleResolvers.Mutation,
    ...feedbackResolvers.Mutation,
  },
};

export default { typeDefs, resolvers };
