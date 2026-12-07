
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export default function Footer() {

    const items = [
    {
      value: "item-1",
      trigger: "How do I reset my password?",
      content:
        "Click on 'Forgot Password' on the login page, enter your email address, and we'll send you a link to reset your password. The link will expire in 24 hours.",
    },
    {
      value: "item-2",
      trigger: "Can I change my subscription plan?",
      content:
        "Yes, you can upgrade or downgrade your plan at any time from your account settings. Changes will be reflected in your next billing cycle.",
    },
    {
      value: "item-3",
      trigger: "What payment methods do you accept?",
      content:
        "We accept all major credit cards, PayPal, and bank transfers. All payments are processed securely through our payment partners.",
    },
]    

    return (
        <div className="flex flex-1 mt-15 w-full justify-center items-center flex-col">
            <div className="m-4 p-4 gap-3">
                <Accordion defaultValue={["item-1"]} className="max-w-lg ">
                    {items.map((item) => (
                        <AccordionItem key={item.value} value={item.value} className='w-full'>
                            <AccordionTrigger className='text-white sm:text-lg md:text-xl lg:text-xl xl:text-xl font-bold font-mono sm:min-w-sm md:min-w-lg'>{item.trigger}</AccordionTrigger>
                            <AccordionContent className='text-white sm:text-lg md:text-xl lg:text-xl xl:text-xl font-bold font-mono'>{item.content}</AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>

            <div className="grid sm:grid-cols-1 md: grid-cols-2 p-2 m-3 gap-5">
                <div className="flex flex-1 justify-center items-center flex-col w-full p-2 m-3 gap-4">
                    <p>
                        Какие-то данные и политика
                    </p>
                </div>

                <div className="flex flex-1 justify-center items-center flex-col w-full p-2 m-3 gap-4">
                    <p>
                        
                    </p>
                </div>
            </div>
        </div>
    )
}