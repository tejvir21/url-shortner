import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFoundPage = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-4 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <span className="flex size-16 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
          404
        </span>
        <h1 className="font-display text-2xl font-bold tracking-tight">Page not found</h1>
        <p className="text-sm text-muted-foreground">
          The page you are looking for does not exist or may have moved.
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <Link to="/">
            <Button variant="gradient">
              <Home /> Home
            </Button>
          </Link>
          <Link to="/home">
            <Button variant="outline">
              Open workspace <ArrowRight />
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFoundPage;
