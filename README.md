This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## docs
Efficient Database Connection
Goal: Connect to MongoDB without crashing the application due to too many connections.

1. The Code (lib/db.js)
JavaScript

import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if(!MONGODB_URI){
    throw new Error("please provide MONGODB_URI");
}

let cached = global.mongoose;

if(!cached){
    cached = global.mongoose = {conn: null, promise: null};
}

async function connectDB(){
  if(cached.conn) {
    return cached.conn
  }
  if(!cached.promise)  {
     cached.promise = mongoose.connect(MONGODB_URI).then((mongoose)=>{
        return mongoose
     })
  }
            
  try {
      cached.conn = await cached.promise
  } 
  catch (error) {
    cached.promise = null
    throw error
  }
  return cached.conn;
}

export default connectDB;
2. Concept for Teaching (The "Why")
Next.js works in a Serverless environment. This means for every API request, the server function starts, runs, and closes.

Problem: If we use standard connection code, every API call will create a new connection. Eventually, the database will choke ("Too many connections" error).

Solution: We use Caching (Storing the connection in a global variable).

3. Analogy (The "Chef" Example)
Scenario: You have a restaurant (The App).

Without Caching: Every time a customer (API Request) comes, you hire a new Chef (Connection), let him cook, and then fire him. This is slow and expensive.

With Caching (Global Variable): You hire one Chef and keep him in the kitchen (global object). When a customer comes, you check: "Is the Chef already here?" If yes, use him. If not, hire one.

4. Interview Corner (Q&A)
Interviewer: Why do we use global.mongoose in Next.js? You: In Next.js (serverless), functions spin up and tear down frequently. To prevent creating multiple database connections for every request, we cache the connection in the global object. This pattern is called the Singleton Pattern.

Part 2: Mongoose Models
Goal: preventing "OverwriteModelError" during development.

1. The Code (models/Todo.js)
JavaScript

export default mongoose.models.Todo || mongoose.model("Todo", TodoSchema)
2. Concept for Teaching (The "Why")
Problem: In Next.js, we have Hot Reloading. When you save a file, the code re-runs. Mongoose tries to create the model named "Todo" again. Mongoose gets angry because a model with that name already exists.

Solution: The OR (||) Operator.

3. Analogy (The "School Admission" Example)
Imagine going to a school admission counter.

Code: mongoose.models.Todo (Check Register) || mongoose.model(...) (New Admission).

Explanation: You ask the clerk, "Is 'Todo' already in the register?"

Yes: "Okay, give me his existing ID." (Left side of ||).

No: "Okay, do a new admission." (Right side of ||).

4. Interview Corner (Q&A)
Interviewer: What happens if I just write export default mongoose.model("Todo", schema) in Next.js? You: It will work the first time. But as soon as I save a file and Next.js hot-reloads, it will crash with OverwriteModelError. This is because Mongoose tries to re-compile a model that already exists in memory.

Part 3: React Query Provider
Goal: Setting up State Management safely for Server-Side Rendering (SSR).

1. The Code (providers/QueryProvider.js)
JavaScript

export function QueryProvider({children}){
  const [queryclient] = useState(()=> new QueryClient())

  return(
    <QueryClientProvider client={queryclient}>
      {children}
      <Toaster/>
    </QueryClientProvider>
  )
}
2. Concept for Teaching (The "Why")
We need to wrap our application in a provider so every component can fetch data easily.

The Trick: We use useState(() => new QueryClient()).

Why useState?: To ensure the queryClient is created only once per component lifecycle and is not shared between different users on the server (Data Leaking).

3. Analogy (The "Shopping Cart" Example)
QueryClient: It is like a Shopping Cart (holds your data/cache).

Global Variable: If you make it a simple global variable, it's like a supermarket where every customer shares the same cart. (User A sees User B's items).

useState: This ensures that every time a user visits the app, they get their own, fresh shopping cart.

4. Interview Corner (Q&A)
Interviewer: Why did you use useState to initialize QueryClient instead of just const client = new QueryClient()? You: In Next.js (SSR), variables can sometimes be shared across requests. If I don't use useState (or a similar mechanism), the Query Cache might be shared between different users, leading to data leaks. useState ensures lazy initialization and stability per session.