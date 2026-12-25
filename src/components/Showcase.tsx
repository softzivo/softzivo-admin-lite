"use client";

import { useState } from "react";
import { CircleCheck, Info, Trash2, TriangleAlert, Upload } from "lucide-react";
import { Dialog, Tabs, Toast } from "@/components/overlays";
import { Avatar, Badge, Button, Field, Meter, Panel, Segments, SelectField, type Tone } from "@/components/ui";

const notes = [
  { icon: Info, tone: "bg-brand-soft text-brand-strong", text: "The price list changes on Monday." },
  { icon: CircleCheck, tone: "bg-good-soft text-good", text: "The order was sent to the warehouse." },
  { icon: TriangleAlert, tone: "bg-bad-soft text-bad", text: "The label printer has no paper. Add paper and try again." },
];

export function Showcase() {
  const [size, setSize] = useState("m");
  const [asking, setAsking] = useState(false);
  const [toast, setToast] = useState("");

  return (
    <div className="grid gap-4 lg:grid-cols-2 xl:gap-5">
      <Panel title="Buttons">
        <div className="flex flex-wrap gap-3">
          <Button>Save changes</Button>
          <Button variant="quiet">
            <Upload aria-hidden="true" className="h-5 w-5" /> Upload list
          </Button>
          <Button variant="danger">
            <Trash2 aria-hidden="true" className="h-5 w-5" /> Delete order
          </Button>
          <Button disabled>Not ready</Button>
        </div>
      </Panel>
      <Panel title="Labels and people">
        <div className="flex flex-wrap items-center gap-3">
          {(["brand", "good", "warn", "bad", "quiet"] as Tone[]).map((t, i) => (
            <Badge key={t} tone={t}>
              {["New", "Paid", "Low", "Late", "Draft"][i]}
            </Badge>
          ))}
          <span className="flex -space-x-2 *:border-2 *:border-surface">
            {["Mina Aldous", "Jana Petersen", "Bram Visser"].map((n) => (
              <Avatar key={n} name={n} />
            ))}
          </span>
        </div>
      </Panel>
      <Panel title="Form fields">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="demo-name" label="Part name" defaultValue="Chain, 11-speed" />
          <SelectField id="demo-shelf" label="Shelf">
            <option>A, drivetrain</option>
            <option>B, brakes</option>
          </SelectField>
          <Field id="demo-price" label="Price" hint="Without tax" inputMode="decimal" />
          <Field id="demo-amount" label="Amount" defaultValue="0" error="Enter a whole number, 1 or more." />
        </div>
      </Panel>
      <Panel title="Messages">
        <ul className="grid gap-3">
          {notes.map(({ icon: Icon, tone, text }) => (
            <li key={text} className={`flex gap-3 rounded-lg px-4 py-3 font-medium ${tone}`}>
              <Icon aria-hidden="true" className="mt-px h-5 w-5 shrink-0" />
              {text}
            </li>
          ))}
        </ul>
      </Panel>
      <Panel title="Dialog and notice">
        <p className="mb-4 text-muted">A dialog asks before something is lost. A notice says that something worked.</p>
        <div className="flex flex-wrap gap-3">
          <Button variant="quiet" onClick={() => setAsking(true)}>
            Open dialog
          </Button>
          <Button variant="quiet" onClick={() => setToast("Price list saved")}>
            Show notice
          </Button>
        </div>
        <Dialog
          open={asking}
          onClose={() => setAsking(false)}
          title="Delete order W-2481?"
          actions={
            <>
              <Button variant="quiet" onClick={() => setAsking(false)}>
                Keep it
              </Button>
              <Button
                variant="danger"
                onClick={() => {
                  setAsking(false);
                  setToast("Order deleted");
                }}
              >
                Delete order
              </Button>
            </>
          }
        >
          The customer is not told. You can’t bring the order back.
        </Dialog>
        <Toast message={toast} onDone={() => setToast("")} />
      </Panel>
      <Panel title="Choices and progress">
        <Segments
          label="Size"
          options={[
            { value: "s", label: "Small" },
            { value: "m", label: "Medium" },
            { value: "l", label: "Large" },
          ]}
          value={size}
          onChange={setSize}
        />
        <div className="mt-6 grid gap-4">
          <Meter value={72} max={100} />
          <Meter value={38} max={100} tone="warn" />
          <Meter value={9} max={100} tone="bad" />
        </div>
      </Panel>
      <Panel title="Tabs" className="lg:col-span-2">
        <Tabs
          label="Part details"
          tabs={[
            { title: "Details", content: "Fits 11-speed cassettes. 116 links, with a quick link in the box." },
            { title: "Suppliers", content: "Two suppliers. The faster one delivers in three days." },
            { title: "History", content: "The price last changed in January, from $22.90 to $24.50." },
          ]}
        />
      </Panel>
    </div>
  );
}
