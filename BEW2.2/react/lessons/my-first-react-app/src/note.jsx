// XML behaves like HTML, but if you want to use multiline, you have to use brackets.
// ID can be declared as per HTML， others are different
// class -> className, style -> style={{styleKey: value}}
// Above is an example
// You can also add variables into your XML by just using {}
// Another reason why we use XML, is because we can recycle the elements.
import "./note.css";
export default function HelloWorld() {
  return <h1 className="hello-world-class">hello world</h1>;
}
