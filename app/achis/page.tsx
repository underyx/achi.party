"use client";

import { createClient } from "@/utils/supabase/client";
import { useEffect, useState } from "react";
import { Card, SimpleGrid } from "@mantine/core";
export default function Page() {
  const [achis, setAchis] = useState<any[] | null>(null);
  const supabase = createClient();

  useEffect(() => {
    const getData = async () => {
      const { data } = await supabase.from("achievement").select();
      setAchis(data);
    };
    getData();
  }, []);

  return (
    <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="md">
      {achis?.map((achi) => (
        <Card key={achi.id} shadow="sm">
          <Card.Section p="md">
            <div className="flex flex-col gap-2">
              <h3 className="text-xl font-semibold">{achi.title}</h3>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span>{new Date(achi.created_at).toLocaleDateString()}</span>
                {achi.url && (
                  <a
                    href={achi.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:underline"
                  >
                    {achi.url}
                  </a>
                )}
              </div>
            </div>
          </Card.Section>
        </Card>
      ))}
    </SimpleGrid>
  );
}
