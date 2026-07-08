import { handleLogin } from "../utils/redirect";
import {
  Card,
  CardFooter,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-muted px-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <CardTitle> Entrar na sua conta</CardTitle>
          <CardDescription>
            Faça login com sua conta do Github para acessar o Dashboard
          </CardDescription>
        </CardHeader>

        <CardFooter className="rounded-md flex-col gap-2">
          <form action={handleLogin}>
            <Button variant="outline" className="bg-black text-white w-full">
              Entrar com Github
            </Button>
          </form>
        </CardFooter>
      </Card>
    </main>
  );
}
