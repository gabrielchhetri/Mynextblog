"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Target, Trophy } from "lucide-react"

interface EditGoalDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    currentGoal: number
    onSave: (newGoal: number) => void
}

export function EditGoalDialog({ open, onOpenChange, currentGoal, onSave }: EditGoalDialogProps) {
    const [goal, setGoal] = useState(currentGoal)

    const handleSave = () => {
        onSave(goal)
        onOpenChange(false)
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <Target className="w-5 h-5 text-primary" />
                        Set Monthly Goal
                    </DialogTitle>
                    <DialogDescription>
                        How many posts do you want to publish this month?
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-6 py-4">
                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <Label htmlFor="goal" className="text-base font-medium">
                                Target Posts
                            </Label>
                            <span className="text-2xl font-bold text-primary tabular-nums">
                                {goal}
                            </span>
                        </div>
                        <Slider
                            id="goal"
                            min={1}
                            max={50}
                            step={1}
                            value={[goal]}
                            onValueChange={(value) => setGoal(value[0])}
                            className="py-2"
                        />
                        <div className="flex justify-between text-xs text-muted-foreground">
                            <span>1 post</span>
                            <span>50 posts</span>
                        </div>
                    </div>

                    <div className="rounded-lg bg-muted/50 p-4 border border-dashed">
                        <div className="flex items-start gap-3">
                            <Trophy className="w-5 h-5 text-amber-500 mt-0.5" />
                            <div className="space-y-1">
                                <p className="text-sm font-medium">Achievement Strategy</p>
                                <p className="text-xs text-muted-foreground">
                                    {goal < 5 ?
                                        "Great start! Consistency is key." :
                                        goal < 15 ?
                                            "Solid pace! That's about " + Math.round(goal / 4) + " posts per week." :
                                            "Ambitious! You're aiming for serious growth."
                                    }
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)}>
                        Cancel
                    </Button>
                    <Button onClick={handleSave}>
                        Save Goal
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
