import { Card, CardHeader, CardContent } from "./card";

export function ChartCard({
  title,
  description,
  action,
  children,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Card className="h-full flex flex-col">
      <CardHeader title={title} description={description} action={action} />
      <CardContent className="flex-1 min-h-[300px] flex items-center justify-center">
        {children}
      </CardContent>
    </Card>
  );
}
