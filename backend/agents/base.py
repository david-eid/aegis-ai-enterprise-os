from dataclasses import dataclass
from typing import Generic, Protocol, TypeVar


InputT = TypeVar("InputT")
OutputT = TypeVar("OutputT")


@dataclass(frozen=True)
class AgentResult(Generic[OutputT]):
    agent: str
    output: OutputT
    confidence: float


class BaseAgent(Protocol[InputT, OutputT]):
    name: str

    def run(self, payload: InputT) -> AgentResult[OutputT]:
        ...
