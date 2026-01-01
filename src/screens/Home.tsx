import { Page, Navbar, List, ListItem, Toggle, App, Range } from "konsta/react";
import { useState } from "react";

export function Home() {
  const [checked1, setChecked1] = useState(true);
  const [checked2, setChecked2] = useState(true);
  const [checked3, setChecked3] = useState(true);
  const [checked4, setChecked4] = useState(true);

  const [volume, setVolume] = useState(50);
  const [price, setPrice] = useState(150);
  const [red, setRed] = useState(100);
  const [green, setGreen] = useState(50);
  const [blue, setBlue] = useState(75);

  return (
    <App safeAreas theme="ios">
      <Page>
        <Navbar title="Toggle" />

        <List strong inset>
          <ListItem
            label
            title="Item 1"
            after={
              <Toggle
                component="div"
                className="-my-1"
                checked={checked1}
                onChange={() => setChecked1(!checked1)}
              />
            }
          />
          <ListItem
            label
            title="Item 2"
            after={
              <Toggle
                component="div"
                className="-my-1 k-color-brand-red"
                checked={checked2}
                onChange={() => setChecked2(!checked2)}
              />
            }
          />
          <ListItem
            label
            title="Item 3"
            after={
              <Toggle
                component="div"
                className="-my-1 k-color-brand-green"
                checked={checked3}
                onChange={() => setChecked3(!checked3)}
              />
            }
          />
          <ListItem
            label
            title="Item 4"
            after={
              <Toggle
                component="div"
                className="-my-1 k-color-brand-yellow"
                checked={checked4}
                onChange={() => setChecked4(!checked4)}
              />
            }
          />

          <ListItem
            innerClassName="flex gap-4 items-center"
            innerChildren={
              <>
                <span>0</span>
                <Range
                  value={volume}
                  step={10}
                  onChange={(e) => setVolume(e.target.value)}
                />
                <span>100</span>
              </>
            }
          />

          <ListItem
            innerClassName="flex gap-4 items-center"
            innerChildren={
              <>
                <span>$0</span>
                <Range
                  value={price}
                  step={1}
                  min={0}
                  max={1000}
                  onChange={(e) => setPrice(e.target.value)}
                />
                <span>$1000</span>
              </>
            }
          />

          <ListItem
            innerChildren={
              <Range
                className="k-color-brand-red"
                value={red}
                step={1}
                min={0}
                max={255}
                onChange={(e) => setRed(e.target.value)}
              />
            }
          />
          <ListItem
            innerChildren={
              <Range
                className="k-color-brand-green"
                value={green}
                step={1}
                min={0}
                max={255}
                onChange={(e) => setGreen(e.target.value)}
              />
            }
          />
          <ListItem
            innerChildren={
              <Range
                className="k-color-brand-blue"
                value={blue}
                step={1}
                min={0}
                max={255}
                onChange={(e) => setBlue(e.target.value)}
              />
            }
          />
        </List>
      </Page>
    </App>
  );
}
