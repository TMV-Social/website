import ProseableText from './proseableText';

export default function PostBody({content}) {
  return (
    <div className="max-w-2xl mx-auto">
      <ProseableText blocks={content} />
    </div>
  );
}
